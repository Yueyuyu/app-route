import path from 'node:path'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { randomBytes, randomUUID, timingSafeEqual } from 'node:crypto'
import { atomicWrite, readOptional } from '../../storage/localState.ts'
import type { ProcessRouteState, WindowsRoutingStatus } from '../../../shared/windowsProcessRouting.ts'
import { processBasename, processPathKey } from '../../../shared/applicationIdentity.ts'
import { protectedProcessPath } from '../../../shared/protectedApplications.ts'
import type { Application } from '../../../shared/application.ts'
import { assertNoSystemHostRouting } from '../../../core/managedRouting.ts'
import { resolveProcessFamily } from './processFamily.ts'
import { flowsFrom, openRouterChannel, request, type RouterChannel } from './processRouterProtocol.ts'
import { hasLocalUdpRelay } from './socksUdp.ts'

export const processLeaseFile = 'windows-process-routing.lease'
const enableFirst = '请先启用 AppRoute 内置的 Windows 分流组件。'
const driverFailure = 'Windows 未能启用分流。请检查驱动许可或中继端口是否被占用。'
const invalidLease = '进程分流已由恢复工具撤销，请刷新列表。'
const reservedPorts = new Set([34010, 34011])
const nonzero = (data: Buffer) => {
  if (data.length !== 4 || !data.readUInt32LE()) throw Error(driverFailure)
  return data.readUInt32LE()
}
export interface ProcessEntry { id: string; port: number; mode: 'direct' | 'proxy'; processPaths?: string[] }
export interface ProcessNetwork { systemPorts: number[]; upstream?: number; upstreamIdentity?: string }
interface Plan { entry: ProcessEntry; paths: string; system: number[]; udpPort?: number; identity?: string }
interface Binding { plan: Plan; rules: number[]; verifiedRules: number[]; proxies: number[]; since: number; state: ProcessRouteState }
export interface ProcessRouting {
  status(): Promise<WindowsRoutingStatus>
  enable(): Promise<void>
  lease(previous?: string): Promise<string>
  identify(application: Application, verifiedPaths?: string[], runningOnly?: boolean): Promise<Application>
  sync(entries: ProcessEntry[], lease: string | undefined, network: ProcessNetwork): Promise<void>
  inspect(): Promise<void>
  evidenceFor(id: string, header?: string): ((received: number, mode: 'direct' | 'proxy') => void) | undefined
  state(id: string): ProcessRouteState | undefined
  close(): void
}
export class WindowsProcessRouter implements ProcessRouting {
  private readonly guard: string
  private channel?: RouterChannel
  private token?: string
  private readonly bindings = new Map<string, Binding>()
  private readonly configs = new Map<string, { id: number; count: number; proof?: string }>()
  private capability?: { at: number; state: WindowsRoutingStatus }
  private udpCheck?: { port: number; owner?: string; until: number; ok: boolean }
  private readonly directory: string
  private readonly open: typeof openRouterChannel
  private readonly probe: typeof hasLocalUdpRelay
  private readonly family: typeof resolveProcessFamily
  constructor(root: string, directory: string, open = openRouterChannel, probe = hasLocalUdpRelay, family = resolveProcessFamily) {
    this.directory = directory; this.open = open; this.probe = probe; this.family = family
    this.guard = path.join(root, processLeaseFile)
  }
  async identify(app: Application, verifiedPaths?: string[], runningOnly = false) {
    const found = await this.family({ ...app, processPaths: undefined, processWarnings: undefined, processes: [processBasename(app.path!)] }, verifiedPaths, runningOnly)
    const paths = (found.processPaths ?? []).filter(file => {
      if (protectedProcessPath(file) || /[;,]/.test(file) || file.length >= 260) return false
      try { assertNoSystemHostRouting([{ ...app, path: file, processes: [processBasename(file)], processPaths: [file] }]); return true } catch { return false }
    })
    if (!paths.length || processPathKey(paths[0]) !== processPathKey(app.path!)) throw Error('主程序无法安全识别，请重新扫描。')
    return { ...app, processPaths: paths, processes: [...new Set(paths.map(processBasename))], processWarnings: undefined }
  }
  async status(): Promise<WindowsRoutingStatus> {
    if (this.channel) return { state: 'active' }
    if (this.capability && Date.now() - this.capability.at < 15000) return this.capability.state
    const ok = await promisify(execFile)(path.join(this.directory, 'AppRoute.NetworkSetup.exe'), ['status'], { windowsHide: true, timeout: 5000 }).then(() => true, () => false)
    const state: WindowsRoutingStatus = { state: ok ? 'ready' : 'missing' }
    this.capability = { at: Date.now(), state }
    return state
  }
  async enable() {
    try {
      await promisify(execFile)(path.join(this.directory, 'AppRoute.NetworkSetup.exe'), ['install'], { windowsHide: true, timeout: 110000 })
    } catch (error) {
      if ((error as { code?: number }).code === 1223) throw Error('已取消 Windows 授权，原联网方式已保留。')
      throw Error('内置分流组件启用失败，请检查 Windows 授权和组件状态。')
    } finally { this.capability = undefined }
  }
  async lease(previous?: string) {
    if (previous) {
      if (await readOptional(this.guard) !== previous) throw Error(invalidLease)
      return previous
    }
    const token = randomUUID()
    await atomicWrite(this.guard, token)
    return token
  }
  private async addConfig(udp: boolean, port: number, ids: number[]) {
    const key = (udp ? 'udp/' : 'tcp/') + port
    let config = this.configs.get(key)
    if (!config) {
      const proof = udp ? undefined : randomBytes(24).toString('hex')
      const id = nonzero(await this.channel!.send(request.addProxy(udp, port, proof)))
      this.configs.set(key, config = { id, count: 0, proof })
    }
    config.count++; ids.push(config.id)
    return config.id
  }
  private async remove(binding: Pick<Binding, 'rules' | 'proxies'>) {
    for (const id of binding.rules) nonzero(await this.channel!.send(request.removeRule(id)))
    for (const id of binding.proxies) {
      for (const [key, config] of this.configs) if (config.id === id && --config.count === 0) {
        nonzero(await this.channel!.send(request.removeProxy(id))); this.configs.delete(key); break
      }
    }
  }
  private async add(plan: Plan) {
    const { entry, paths, system, udpPort } = plan
    const binding: Binding = { plan, rules: [], verifiedRules: [], proxies: [], since: Date.now(),
      state: { active: true, udp: entry.mode === 'direct' ? 'direct' : udpPort ? 'upstream' : 'blocked' } }
    try {
      const tcp = await this.addConfig(false, entry.port, binding.proxies)
      const rule = async (hosts: string, ports: string, udp: boolean, action: 'proxy' | 'block', config: number, local = false) => {
        const id = nonzero(await this.channel!.send(request.addRule(paths, hosts, ports, udp, action, config, local)))
        binding.rules.push(id)
        if (!local) binding.verifiedRules.push(id)
      }
      // 应用已向 Windows 的 HTTP 代理发 CONNECT 时，交给本地入口读取其原始目标。
      for (const port of system) await rule('127.0.0.1', String(port), false, 'proxy', tcp, true)
      await rule('*', '*', false, 'proxy', tcp)
      if (entry.mode === 'proxy') {
        const udp = udpPort ? await this.addConfig(true, udpPort, binding.proxies) : 0
        await rule('*', '*', true, udp ? 'proxy' : 'block', udp)
      }
      return binding
    } catch (error) { await this.remove(binding); throw error }
  }
  async sync(entries: ProcessEntry[], lease: string | undefined, network: ProcessNetwork) {
    if (!entries.length) { this.close(); return }
    if (!lease || await readOptional(this.guard) !== lease) { this.close(); throw Error(invalidLease) }
    if (this.token !== lease) this.close()
    if (!this.channel) {
      if ((await this.status()).state === 'missing') throw Error(enableFirst)
      this.channel = await this.open(path.join(this.directory, 'AppRoute.NetworkClient.exe'), this.guard, lease)
      this.token = lease
      try { if (nonzero(await this.channel.send(request.hello())) !== 1) throw Error(driverFailure) } catch (e) { this.close(); throw e }
    }
    const { upstream, upstreamIdentity } = network
    if (upstream && reservedPorts.has(upstream) || network.systemPorts.some(p => reservedPorts.has(p))) throw Error('应用的进程或分流端口冲突。')
    if (upstream && entries.some(e => e.mode === 'proxy') && (!this.udpCheck || this.udpCheck.port !== upstream ||
        this.udpCheck.owner !== upstreamIdentity || this.udpCheck.until < Date.now())) {
      this.udpCheck = { port: upstream, owner: upstreamIdentity, until: Date.now() + 30000, ok: await this.probe(upstream) }
    }
    const system = [...new Set(network.systemPorts)].sort((a,b) => a-b)
    const pathOwners = new Set<string>()
    const desired = new Map<string, Plan>()
    for (const entry of entries) {
      if (!entry.processPaths?.length || reservedPorts.has(entry.port) || upstream === entry.port || system.includes(entry.port)) throw Error('应用的进程或分流端口冲突。')
      for (const file of entry.processPaths) {
        const key = processPathKey(file)
        if (pathOwners.has(key)) throw Error('同一个辅助进程已归属另一个应用。')
        pathOwners.add(key)
      }
      desired.set(entry.id, { entry, paths: entry.processPaths.join(';'), system,
        udpPort: entry.mode === 'proxy' && upstream && this.udpCheck?.port === upstream && this.udpCheck.ok ? upstream : undefined,
        identity: entry.mode === 'proxy' ? upstreamIdentity : undefined })
    }
    // 先构建改动的规则。任何一步失败都释放本会话，调用者据磁盘上的旧选择重建。
    try {
      for (const [id, next] of desired) {
        const prev = this.bindings.get(id)
        if (prev && JSON.stringify(prev.plan) === JSON.stringify(next)) continue
        const binding = await this.add(next)
        if (prev) await this.remove(prev)
        this.bindings.set(id, binding)
      }
      for (const [id, old] of this.bindings) if (!desired.has(id)) { await this.remove(old); this.bindings.delete(id) }
      nonzero(await this.channel.send(request.start()))
    } catch (error) { this.close(); throw error }
  }
  evidenceFor(id: string, header?: string) {
    const binding = this.bindings.get(id)
    if (!binding || !header?.startsWith('Basic ') || header.length > 700) return
    const m = /^(\d+)\/(\d+)\/([^/\\:\s][^/\\:]*):([a-f\d]{48})$/.exec(Buffer.from(header.slice(6), 'base64').toString('utf8'))
    const proof = this.configs.get('tcp/' + binding.plan.entry.port)?.proof
    if (!m || !proof || !timingSafeEqual(Buffer.from(proof), Buffer.from(m[4])) || !binding.rules.includes(Number(m[2])) ||
        !binding.plan.entry.processPaths!.some(p => processBasename(p).toLowerCase() === m[3].toLowerCase()) || Number(m[1]) <= 0) return
    return (received: number, mode: 'direct' | 'proxy') => {
      if (received > 0 && this.bindings.get(id) === binding && binding.plan.entry.mode === mode)
        binding.state.evidence = { at: new Date().toISOString(), pid: Number(m[1]), process: m[3], protocol: 'TCP', received, mode }
    }
  }
  async inspect() {
    if (!this.channel) return
    try {
      const now = Date.now()
      const flows = flowsFrom(await this.channel.send(request.flows()))
      for (const binding of this.bindings.values()) {
        const names = binding.plan.entry.processPaths!.map(f => processBasename(f).toLowerCase())
        const flow = flows.find(f => f.udp && binding.verifiedRules.includes(f.rule) && binding.proxies.includes(f.proxy) && f.pid > 0 &&
          names.includes(f.process.toLowerCase()) && f.received > 0 && (f.age === 0xffffffff ? f.udp : now - f.age >= binding.since - 100))
        if (flow) binding.state.evidence = { at: new Date(now).toISOString(), pid: flow.pid, process: flow.process,
          protocol: flow.udp ? 'UDP' : 'TCP', received: flow.received, mode: binding.plan.entry.mode }
      }
    } catch (e) { this.close(); throw e }
  }
  state(id: string) { return this.bindings.get(id)?.state }
  close() {
    this.channel?.close(); this.channel = undefined; this.token = undefined; this.bindings.clear(); this.configs.clear()
  }
}
