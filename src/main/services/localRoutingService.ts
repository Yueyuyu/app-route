import path from 'node:path'
import fs from 'node:fs/promises'
import { randomUUID } from 'node:crypto'
import { assertNoSystemHostRouting, managedApplications, protectedProcessPath } from '../../core/managedRouting.ts'
import { bindDomainExceptions, matchingDomainException } from '../../core/domainExceptions.ts'
import { processBasename, processPathKey } from '../../shared/applicationIdentity.ts'
import type { Application } from '../../shared/application.ts'
import type { ApplyRequest, AutomaticApplyResult, DiagnosticCheck, IntegrationStatus, ManagedApplication } from '../../shared/integration.ts'
import type { ImportedRoutingOptions } from './settingsTransfer.ts'
import { appRouteDataDirectory, recoveryEntryName } from '../platform/paths.ts'
import { atomicWrite, readOptional, withLock } from '../storage/localState.ts'
import { OperationTimings } from './operationTimings.ts'
import { checkUpstreamConnection, listenForApplication, type ApplicationOutlet } from './applicationProxy.ts'
import { createUpstreamDiscovery, type DiscoverUpstreams } from '../platform/upstreamDiscovery.ts'
import { selectUpstream, type ResolvedUpstream } from '../platform/upstreamPorts.ts'
import { processLeaseFile, type ProcessRouting, type ProcessNetwork } from '../platform/windows/processRouter.ts'
import type { WindowsRoutingStatus } from '../../shared/windowsProcessRouting.ts'
import { isUpstreamClient, validPort, validUpstreamPreference, type UpstreamMode, type UpstreamPreference } from '../../shared/upstream.ts'

interface Entry extends ManagedApplication { port: number; mode: 'direct' | 'proxy'; windowsProcess?: true }
interface Configuration { version: 1; revision: string; upstreamMode?: UpstreamMode; upstreamPort?: number; processLease?: string; entries: Entry[] }
type Listener = Awaited<ReturnType<typeof listenForApplication>>
const empty = (): Configuration => ({ version: 1, revision: 'initial', entries: [] })
const fixedUpstream = 'upstream'
// 旧版已明确指定的端口继续使用手动模式。没有指定端口的资料默认自动跟随。
const configuredMode = (state: Configuration): UpstreamMode => state.upstreamMode ?? (state.upstreamPort === undefined ? 'auto' : 'manual')
const changed = '本地分流设置已变化，请刷新后重试。'
export const externalWriteDisabled = '上游由原客户端管理。AppRoute 只修改自己的本地入口。'
const corrupt = '本地分流记录无法校验，已停止入口。请检查备份。'

function applicationEntry(app: Application): ManagedApplication {
  if (!app?.path || protectedProcessPath(app.path) || !Array.isArray(app.processes) || [...app.processes, ...(app.processPaths ?? [])].some(name => typeof name !== 'string' || protectedProcessPath(name))) throw new Error('此程序受保护或缺少有效路径，不能接入。')
  assertNoSystemHostRouting([app])
  const primary = processBasename(app.path)
  const candidate = { ...app, processes: [primary], processPaths: [app.path], processWarnings: undefined }
  return managedApplications([candidate], fixedUpstream)[0]
}
function parseConfiguration(text: string | null): Configuration {
  if (text === null) return empty()
  try {
    const state = JSON.parse(text) as Configuration
    if (state.version !== 1 || typeof state.revision !== 'string' || !state.revision || !Array.isArray(state.entries) || state.entries.length > 256 ||
        state.upstreamPort !== undefined && !validPort(state.upstreamPort)) throw new Error()
    const mode = configuredMode(state)
    if (mode !== 'auto' && mode !== 'manual' && !isUpstreamClient(mode) ||
        (mode === 'manual') !== (state.upstreamPort !== undefined)) throw new Error()
    if (state.processLease !== undefined && !/^[0-9a-f]{8}(?:-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i.test(state.processLease)) throw new Error()
    const ports = new Set<number>(), ids = new Set<string>(), paths = new Set<string>()
    for (const entry of state.entries) {
      const file = entry.processPaths?.[0]
      if (!file || !['direct', 'proxy'].includes(entry.mode) || !validPort(entry.port) || entry.port < 1024 || entry.port === state.upstreamPort ||
        ports.has(entry.port) || ids.has(entry.id) || paths.has(processPathKey(file))) throw new Error()
      applicationEntry({ ...entry, path: file, source: 'manual', category: '' })
      if (entry.windowsProcess !== undefined && (entry.windowsProcess !== true || !state.processLease || !entry.processPaths?.length)) throw new Error()
      if (entry.domainExceptions) entry.domainExceptions = bindDomainExceptions(entry.domainExceptions, fixedUpstream)
      ports.add(entry.port); ids.add(entry.id); paths.add(processPathKey(file))
    }
    return state
  } catch { throw new Error(corrupt) }
}

/** AppRoute 的回环入口和 Windows 按应用规则共用出口选择。上游客户端始终只读。 */
export class LocalRoutingService {
  readonly root: string
  readonly statePath: string
  readonly recoveryPath: string
  readonly timings = new OperationTimings()
  private readonly listeners = new Map<string, Listener>()
  private readonly lastForward = new Map<string, { at: string; mode: ApplicationOutlet['mode'] }>()
  private upstream: ResolvedUpstream = { mode: 'auto', state: 'unavailable', candidates: [] }
  private refreshingFamilies = false
  private nextFamilyCheck = 0
  private familyWarning?: string
  private upstreamGeneration = 0
  private systemPorts: number[] = []
  private readonly discover: DiscoverUpstreams
  private current: Configuration = empty()
  private tail: Promise<unknown> = Promise.resolve()
  private closed = false
  private readonly listen: typeof listenForApplication
  private readonly recoveryInstaller?: () => Promise<unknown>
  private installation?: Promise<void>
  private recoveryVerified = false
  private readonly windows?: ProcessRouting
  constructor(root = appRouteDataDirectory(), listen = listenForApplication, recoveryInstaller?: () => Promise<unknown>, discover: DiscoverUpstreams = createUpstreamDiscovery(), windows?: ProcessRouting) {
    this.windows = windows
    this.discover = discover
    this.recoveryInstaller = recoveryInstaller
    this.listen = listen
    this.root = root
    this.statePath = path.join(root, 'local-routing-v1.json')
    this.recoveryPath = path.join(root, 'recovery', recoveryEntryName())
  }
  async prepareRecovery() {
    if (!this.recoveryInstaller) return
    this.installation ??= this.recoveryInstaller().then(() => { this.recoveryVerified = true }).catch(() => {
      this.recoveryVerified = false
      throw new Error('离线恢复工具未就绪，请重试。')
    }).finally(() => { this.installation = undefined })
    return this.installation
  }
  private run<T>(operation: () => Promise<T>): Promise<T> {
    const result = this.tail.then(operation)
    this.tail = result.catch(() => {})
    return result
  }
  private read() { return readOptional(this.statePath).then(parseConfiguration) }
  private async resolveUpstream(state: Configuration) {
    const mode = configuredMode(state)
    const candidates = mode !== 'manual' || this.windows ? (await this.discover().catch(() => [])).filter(candidate => !state.entries.some(entry => entry.port === candidate.port)) : []
    const next: ResolvedUpstream = mode === 'manual'
      ? { mode, state: 'ready', source: 'manual', port: state.upstreamPort, candidates: [] }
      : selectUpstream(candidates, mode)
    if (this.closed || state.revision !== this.current.revision) return
    if (next.port !== this.upstream.port || next.pid !== this.upstream.pid || next.client !== this.upstream.client || mode !== this.upstream.mode) {
      this.upstreamGeneration++
      for (const [id, seen] of this.lastForward) if (seen.mode === 'proxy') this.lastForward.delete(id)
    }
    this.systemPorts = [...new Set(candidates.filter(c => c.system).map(c => c.port))]
    this.upstream = next
    return next
  }
  private generation(mode: ApplicationOutlet['mode']) {
    return mode === 'proxy' ? this.current.revision + '/' + this.upstreamGeneration : this.current.revision
  }
  private async open(id: string, port: number) {
    return this.listen(port, async host => {
      const state = this.current
      const route = state.entries.find(item => item.id === id)
      if (!route || this.closed) return
      const mode = matchingDomainException(route, host)?.mode ?? route.mode
      if (mode === 'direct') return { mode, generation: this.generation(mode) }
      const outlet = await this.resolveUpstream(state)
      if (!outlet || state.revision !== this.current.revision) return
      return { mode, upstream: outlet.port, generation: this.generation(mode) }
    }, selection => {
      if (!this.closed && this.generation(selection.mode) === selection.generation) this.lastForward.set(id, { mode: selection.mode, at: new Date().toISOString() })
    }, undefined, () => this.current.entries.find(e => e.id === id)?.windowsProcess ? this.systemPorts : [], header => this.windows?.evidenceFor(id, header))
  }
  private nativeNetwork(): ProcessNetwork {
    return { systemPorts: this.systemPorts, upstream: this.upstream.port, upstreamIdentity: [this.upstream.client, this.upstream.pid, this.upstream.port].join('/') }
  }
  private async nativeSync(state: Configuration, ports: Map<string, Listener> = this.listeners) {
    const active = state.entries.filter(e => e.windowsProcess && ports.get(e.id)?.port === e.port)
    await this.windows?.sync(active, state.processLease, this.nativeNetwork())
  }
  async enableWindowsRouting() {
    if (!this.windows) throw new Error('当前平台无法启用 Windows 分流。')
    await this.prepareRecovery()
    await this.windows.enable()
    return this.status()
  }
  private async synchronize(state: Configuration) {
    const previous = this.current
    this.current = state
    for (const [id, listener] of this.listeners) {
      const route = state.entries.find(item => item.id === id)
      if (route?.port !== listener.port) { listener.close(); this.listeners.delete(id); this.lastForward.delete(id) }
      else if (previous.revision !== state.revision && (JSON.stringify(previous.entries.find(item => item.id === id)) !== JSON.stringify(route) || previous.upstreamPort !== state.upstreamPort)) this.lastForward.delete(id)
    }
    if (this.closed) return
    for (const entry of state.entries) {
      if (!this.listeners.has(entry.id)) {
        try {
          const listener = await this.open(entry.id, entry.port)
          if (this.closed) listener.close(); else this.listeners.set(entry.id, listener)
        }
        catch { /* 地址属于其他进程时保留设置，状态明确显示端口不可用。 */ }
      }
    }
  }
  async state() {
    const state = await this.read()
    const localUpstream: UpstreamPreference = { mode: configuredMode(state), ...(state.upstreamPort === undefined ? {} : { port: state.upstreamPort }) }
    return { revision: state.revision, managed: state.entries, localUpstream }
  }
  /** 进程树扫描在写锁外执行。用户切换或离线恢复优先，旧扫描不能复活规则。 */
  async refreshProcessFamilies() {
    if (!this.windows || this.closed || this.refreshingFamilies || Date.now() < this.nextFamilyCheck) return
    this.refreshingFamilies = true
    try {
      const state = await this.read()
      const active = state.entries.filter(entry => entry.windowsProcess)
      if (!active.length) { this.familyWarning = undefined; return }
      this.nextFamilyCheck = Date.now() + 10_000
      const updates = new Map<string, Entry>()
      let failed = false
      // 并行读取共享同一次 Windows 进程快照。定时刷新只检查运行中的后代。
      await Promise.all(active.map(async entry => {
        try {
          const app = { ...entry, path: entry.processPaths![0], source: 'manual' as const, category: '' }
          const found = await this.windows!.identify(app, entry.processPaths, true)
          const known = new Set(entry.processPaths!.map(processPathKey))
          if (found.processPaths && (found.processPaths.length !== known.size || found.processPaths.some(file => !known.has(processPathKey(file))))) {
            updates.set(entry.id, { ...entry, processPaths: found.processPaths, processes: found.processes })
          }
        } catch { failed = true }
      }))
      await this.run(() => withLock(path.join(this.root, 'local-routing-lock'), async () => {
        if (this.closed || (await this.read()).revision !== state.revision) return
        this.familyWarning = failed ? '辅助进程核对未完成，将自动重试。' : undefined
        if (!updates.size) return
        const next = { ...state, revision: randomUUID(), entries: state.entries.map(entry => updates.get(entry.id) ?? entry) }
        try {
          await this.nativeSync(next)
          await atomicWrite(this.statePath, JSON.stringify(next))
        } catch (error) {
          await this.nativeSync(state).catch(() => this.windows?.close())
          throw error
        }
        await this.synchronize(next)
      }))
    } catch { this.familyWarning = '辅助进程核对未完成，将自动重试。' }
    finally { this.refreshingFamilies = false }
  }
  async status(): Promise<IntegrationStatus> {
    return this.run(async () => {
      let dataIssue = false
      let state: Configuration
      try { state = await this.read() } catch { state = { ...empty(), revision: 'damaged' }; dataIssue = true }
      await this.synchronize(state)
      await this.resolveUpstream(state)
      let windows: WindowsRoutingStatus | undefined
      if (this.windows) {
        try {
          await this.nativeSync(state)
          await this.windows.inspect()
          windows = await this.windows.status()
        } catch (error) { windows = { state: 'unavailable', message: error instanceof Error ? error.message : 'Windows 分流服务不可用。' } }
      }
      const { pid: _owner, ...upstream } = this.upstream
      const legacyCount = await readOptional(path.join(this.root, 'state.json')).then(text => {
        if (!text) return 0
        const legacy = JSON.parse(text)
        return Array.isArray(legacy?.managed) ? legacy.managed.length : undefined
      }).catch(() => undefined)
      const entries = state.entries.map(({ id, port, windowsProcess, mode }) => ({ id, port, listening: this.listeners.get(id)?.port === port, lastForwardedAt: this.lastForward.get(id)?.at,
        processRoute: windowsProcess ? this.windows?.state(id) ?? { active: false, udp: mode === 'direct' ? 'direct' as const : 'blocked' as const } : undefined }))
      return { revision: state.revision, connected: !dataIssue && !this.closed, dataIssue, observedAt: new Date().toISOString(),
        managed: state.entries, choices: [], evidence: [], rulesLoaded: !dataIssue && entries.every(entry => entry.listening && entry.processRoute?.active !== false),
        recoveryPath: this.recoveryPath, recoveryReady: this.recoveryVerified,
        localRouting: { upstream, upstreamPort: upstream.port, entries, legacyCount, windows }, warning: dataIssue ? corrupt : this.familyWarning }
    })
  }
  async setUpstream(input: { revision: string; mode?: UpstreamMode; port?: number }) {
    await this.run(() => withLock(path.join(this.root, 'local-routing-lock'), async () => {
      const state = await this.read()
      if (input?.revision !== state.revision) throw new Error(changed)
      if (this.closed) throw new Error(changed)
      const mode = input.mode ?? 'manual'
      if (mode !== 'auto' && mode !== 'manual' && !isUpstreamClient(mode)) throw new Error('上游选择无效。')
      if (mode === 'manual' ? !validPort(input.port) || state.entries.some(entry => entry.port === input.port) : input.port !== undefined)
        throw new Error('请选择有效的本机 HTTP 代理端口，不能指向 AppRoute 自己。')
      if (mode === configuredMode(state) && state.upstreamPort === input.port) return
      const next = { ...state, revision: randomUUID(), upstreamMode: mode, upstreamPort: input.port }
      await atomicWrite(this.statePath, JSON.stringify(next))
      await this.synchronize(next)
    }))
    return this.status()
  }
  async applyAutomatically(request: ApplyRequest, _source?: string, context?: Omit<ImportedRoutingOptions, 'exceptions'> & { exceptions?: Map<string, unknown[]> }): Promise<AutomaticApplyResult> {
    if (request?.proxyStrategy || request?.proxyGroup || request?.missingTargetAction) throw new Error(externalWriteDisabled)
    await this.prepareRecovery()
    await this.run(() => withLock(path.join(this.root, 'local-routing-lock'), async () => {
      const state = await this.read()
      if (request?.revision !== state.revision) throw new Error(changed)
      if (this.closed) throw new Error(changed)
      const preference = context?.upstream
      if (preference && !validUpstreamPreference(preference)) throw new Error('上游选择无效。')
      const upstreamPort = preference ? preference.port : state.upstreamPort
      if (!Array.isArray(request.applications) || (!request.applications.length && !preference) || request.applications.length > 100) throw new Error('请选择 1 至 100 个应用。')
      const entries = new Map(state.entries.map(entry => [entry.id, entry]))
      const reserved = new Map<string, Listener>(), seen = new Set<string>()
      try {
        for (const app of request.applications) {
          if (!app || !['rule', 'direct', 'proxy'].includes(app.mode) || !app.path || typeof app.id !== 'string' || seen.has(app.id)) throw new Error('应用身份或联网方式无效。')
          seen.add(app.id)
          const existing = entries.get(app.id)
          if (existing && processPathKey(existing.processPaths![0]) !== processPathKey(app.path)) throw new Error('应用路径已变化，请重新核对。')
          if (app.mode === 'rule') { entries.delete(app.id); continue }
          // 旧手动入口在启动、历史读取及导入时不会自动获得按进程接管能力。
          const useProcess = Boolean(this.windows && (!_source && !context || existing?.windowsProcess))
          // 切换出口时仍覆盖已核实但暂时退出的组件，只沿用后台保存的身份。
          const verified = useProcess ? await this.windows!.identify(app, existing?.windowsProcess ? existing.processPaths : undefined) : app
          const identity = applicationEntry(verified)
          if (useProcess) { identity.processPaths = verified.processPaths; identity.processes = verified.processes }
          const requestedPort = context?.ports?.get(app.id)
          if (requestedPort !== undefined && (!validPort(requestedPort) || requestedPort < 1024)) throw new Error('本地端口冲突，请重新选择。')
          let port = requestedPort ?? existing?.port
          if (!port || this.listeners.get(app.id)?.port !== port) {
            try {
              const listener = await this.open(app.id, port ?? 0)
              reserved.set(app.id, listener); port = listener.port
            } catch { throw new Error('端口被占用或不可用') }
          }
          if (port === upstreamPort || port === this.upstream.port) throw new Error('本地端口冲突，请重新选择。')
          const exceptions = context?.exceptions?.get(app.id) ?? existing?.domainExceptions ?? []
          const domainExceptions = bindDomainExceptions(exceptions, fixedUpstream)
          if (useProcess && domainExceptions.length) throw new Error('按进程分流需要先清空此应用的域名例外。')
          entries.set(app.id, { ...identity, mode: app.mode, port, ...(useProcess ? { windowsProcess: true } : {}), ...(domainExceptions.length ? { domainExceptions } : {}) })
        }
        if (upstreamPort && [...entries.values()].some(entry => entry.port === upstreamPort)) throw new Error('本地端口冲突，请重新选择。')
        const next = { ...state, ...(preference ? { upstreamMode: preference.mode, upstreamPort } : {}), revision: randomUUID(), entries: [...entries.values()] }
        if (next.entries.some(e => e.windowsProcess) && this.windows) next.processLease = await this.windows.lease(state.processLease)
        else delete next.processLease
        parseConfiguration(JSON.stringify(next))
        if (this.windows) await this.resolveUpstream(this.current)
        try {
          await this.nativeSync(next, new Map([...this.listeners, ...reserved]))
          await atomicWrite(this.statePath, JSON.stringify(next))
        } catch (error) {
          await this.nativeSync(state).catch(() => this.windows?.close())
          throw error
        }
        for (const [id, listener] of reserved) { this.listeners.get(id)?.close(); this.listeners.set(id, listener) }
        reserved.clear()
        await this.synchronize(next)
      } finally { for (const listener of reserved.values()) listener.close() }
    }))
    return { outcome: 'applied', message: '本地入口设置已保存。', status: await this.status() }
  }
  async setDomainExceptions(input: { applicationId: string; revision: string; exceptions: unknown[] }) {
    const state = await this.read()
    const entry = state.entries.find(item => item.id === input?.applicationId)
    if (!entry || !Array.isArray(input.exceptions)) throw new Error('应用身份或联网方式无效。')
    return this.applyAutomatically({ revision: input.revision, applications: [{ ...entry, source: 'manual', category: '', path: entry.processPaths![0] }] },
      undefined, { exceptions: new Map([[entry.id, input.exceptions]]) })
  }
  async recoverAll() {
    // 独立恢复工具也调用此方法。只清空本版本的入口，旧事务和外部文件均不重放。
    await this.run(() => withLock(path.join(this.root, 'local-routing-lock'), async () => {
      const text = await readOptional(this.statePath)
      let state: Configuration
      let damaged = false
      try { state = parseConfiguration(text) } catch {
        await fs.writeFile(path.join(this.root, 'damaged-local-routing-' + randomUUID() + '.json'), text!, { flag: 'wx', mode: 0o600 })
        state = empty(); damaged = true
      }
      const guard = path.join(this.root, processLeaseFile)
      if (state.processLease || await readOptional(guard) !== null) await atomicWrite(guard, randomUUID())
      this.windows?.close()
      this.familyWarning = undefined
      const next = { ...state, processLease: undefined, revision: randomUUID(), entries: [] }
      if (damaged || state.entries.length) await atomicWrite(this.statePath, JSON.stringify(next))
      await this.synchronize(next)
    }))
    return { restored: true, message: 'AppRoute 本地入口已停用。已接入的应用请恢复原代理设置。' }
  }
  async diagnose(): Promise<DiagnosticCheck[]> {
    const status = await this.status()
    const checks = [{ name: '本地分流入口', ok: status.rulesLoaded && status.connected, detail: status.rulesLoaded && status.connected ? '已核对本机监听端口。' : '本地记录或监听端口需要检查。' }]
    if (this.familyWarning) checks.push({ name: '辅助进程', ok: false, detail: this.familyWarning })
    if (!status.managed.some(app => app.mode === 'proxy' || app.domainExceptions?.some(rule => rule.mode === 'proxy'))) return checks
    const upstream = status.localRouting?.upstream
    let detail = '未找到可用的上游。请检查入口设置。'
    let ok = false
    if (upstream?.state === 'ambiguous') detail = '发现多个上游，请选择要使用的客户端。'
    if (upstream?.state === 'ready' && upstream.port) {
      try {
        await checkUpstreamConnection(upstream.port)
        ok = true
        detail = '已通过上游验证 github.com:443 的 TLS 连接。'
      } catch { detail = '通过上游验证 github.com:443 的 TLS 连接失败。' }
    }
    checks.push({ name: '上游连接测试', ok, detail })
    return checks
  }
  close() {
    this.closed = true
    this.windows?.close()
    for (const listener of this.listeners.values()) listener.close()
    this.listeners.clear()
  }
}
