import { execFile } from 'node:child_process'
import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { promisify } from 'node:util'
import { protectedProcessPath } from '../../shared/protectedApplications.ts'
import type { UpstreamClient } from '../../shared/upstream.ts'
import { clashPartyDataDirectory, clashVergeDataDirectory, flClashDataDirectory } from './paths.ts'
import { findUpstreams, identifyProxyProcess, macProxyPorts, parseClientPorts, windowsProxyPorts, type ClientPorts, type OwnedListener, type UpstreamCandidate } from './upstreamPorts.ts'

const exec = promisify(execFile)
async function readCommand(program: string, args: string[], env = process.env) {
  const { stdout } = await exec(program, args, { encoding: 'utf8', windowsHide: true, timeout: 4000, maxBuffer: 8 * 1024 * 1024, env })
  return stdout
}
type SocketOwner = { port: number; pid: number }
function localSocket(address: string): number | undefined {
  const match = /^(?:127\.0\.0\.1|0\.0\.0\.0|\*):([1-9]\d{0,4})$/.exec(address)
  if (match && Number(match[1]) <= 65535) return Number(match[1])
}
export function windowsListeners(text: string): SocketOwner[] {
  return text.split(/\r?\n/).flatMap(line => {
    const row = line.trim().split(/\s+/)
    const port = localSocket(row[1] ?? '')
    return row[0] === 'TCP' && row[2] === '0.0.0.0:0' && row.length === 5 && row[3].toUpperCase() !== 'BOUND' && port && /^[1-9]\d*$/.test(row[4]) ? [{ port, pid: Number(row[4]) }] : []
  })
}
export function macListeners(text: string, processes: string): OwnedListener[] {
  const names = new Map(processes.split('\n').flatMap(line => {
    const match = /^\s*(\d+)\s+(.+?)\s*$/.exec(line)
    return match ? [[Number(match[1]), identifyProxyProcess(path.posix.basename(match[2]), match[2])] as const] : []
  }))
  const listeners: OwnedListener[] = []
  let pid = 0
  for (const line of text.split('\n')) {
    if (line.startsWith('p')) pid = Number(line.slice(1))
    if (!line.startsWith('n')) continue
    const port = localSocket(line.slice(1)), client = names.get(pid)
    if (port && client) listeners.push({ port, pid, client })
  }
  return listeners
}
const registryKey = 'HKCU\\Software\\Microsoft\\Windows\\CurrentVersion\\Internet Settings'
const ownerQuery = [
  '$ErrorActionPreference="SilentlyContinue"', '[Console]::OutputEncoding=[Text.UTF8Encoding]::new($false)',
  '$ids=@($env:APPROUTE_LISTENER_PIDS.Split(",") | ForEach-Object {[int]$_})',
  '$registered=@(([string]$env:APPROUTE_PROXY_PIDS).Split(",") | Where-Object {$_} | ForEach-Object {[int]$_})',
  'ConvertTo-Json -Compress -InputObject @(Get-Process -Id $ids | Where-Object {$registered -contains $_.Id -or $_.ProcessName -match "^(?:clash|flclash|mihomo|neptune|verge-mihomo)"} | Select-Object Id,ProcessName,Path)',
].join(';')

/** 未知品牌只认系统明确登记的 HTTP 数据端口，且该端口须有真实的本机监听进程。 */
export function registeredProxyOwner(name: string, file: string, systemOwner: boolean): UpstreamClient | undefined {
  const known = identifyProxyProcess(name, file)
  if (known) return known
  if (!systemOwner || !file || protectedProcessPath(file) || protectedProcessPath(name) || /^(?:system|idle|svchost|services)$/i.test(name)) return
  return 'system-http'
}
function windowsSnapshot() {
  const system = path.join(process.env.SystemRoot ?? 'C:\\Windows', 'System32')
  const reg = (key: string) => readCommand(path.join(system, 'reg.exe'), ['query', registryKey, '/v', key]).catch(() => '')
  let owners = new Map<number, UpstreamClient | undefined>()
  let lastOwnerCheck = 0, previousSystem = ''
  return async () => {
    const [netstat, enable, server] = await Promise.all([readCommand(path.join(system, 'netstat.exe'), ['-ano', '-p', 'tcp']), reg('ProxyEnable'), reg('ProxyServer')])
    const sockets = windowsListeners(netstat)
    const ports = /ProxyEnable\s+REG_DWORD\s+0x0*1\b/i.test(enable) ? windowsProxyPorts(/ProxyServer\s+REG_SZ\s+([^\r\n]+)/i.exec(server)?.[1] ?? '') : []
    const registered = new Set(sockets.filter(s => ports.includes(s.port) && s.pid > 4).map(s => s.pid))
    const fingerprint = [...registered].sort((a,b) => a-b).join(',')
    const ids = [...new Set(sockets.map(socket => socket.pid))]
    const now = Date.now()
    const query = now - lastOwnerCheck > 30_000 || fingerprint !== previousSystem ? ids : ids.filter(pid => !owners.has(pid))
    if (query.length) {
      const stdout = await readCommand(path.join(system, 'WindowsPowerShell', 'v1.0', 'powershell.exe'), ['-NoProfile', '-NonInteractive', '-Command', ownerQuery],
        { ...process.env, APPROUTE_LISTENER_PIDS: query.join(','), APPROUTE_PROXY_PIDS: fingerprint })
      const rows: { Id: number; ProcessName: string; Path?: string }[] = JSON.parse(stdout)
      for (const pid of query) owners.set(pid, undefined)
      for (const row of rows) owners.set(row.Id, registeredProxyOwner(row.ProcessName, row.Path ?? '', registered.has(row.Id)))
      previousSystem = fingerprint
      if (now - lastOwnerCheck > 30_000) lastOwnerCheck = now
    }
    owners = new Map(ids.map(pid => [pid, owners.get(pid)]))
    const listeners = sockets.flatMap(socket => {
      const client = owners.get(socket.pid)
      return client && (client !== 'system-http' || registered.has(socket.pid) && ports.includes(socket.port)) ? [{ ...socket, client }] : []
    })
    return { listeners, ports }
  }
}
async function macSnapshot() {
  const [system, sockets, processes] = await Promise.all([readCommand('/usr/sbin/scutil', ['--proxy']).catch(() => ''),
    readCommand('/usr/sbin/lsof', ['-nP', '-i4TCP', '-sTCP:LISTEN', '-Fpn']), readCommand('/bin/ps', ['-axo', 'pid=,comm='])])
  return { listeners: macListeners(sockets, processes), ports: macProxyPorts(system) }
}
function clientConfigReader() {
  const cache = new Map<string, { signature: string; value: ClientPorts }>()
  async function read(file: string) {
    try {
      const stat = await fs.stat(file)
      if (!stat.isFile() || stat.size > 64 * 1024 * 1024) return
      const signature = [stat.mtimeMs, stat.ctimeMs, stat.size, stat.ino].join('/')
      const cached = cache.get(file)
      if (cached?.signature === signature) return cached.value
      const value = parseClientPorts(await fs.readFile(file, 'utf8'))
      cache.set(file, { signature, value })
      return value
    } catch { return undefined }
  }
  // diffWorkDir 时只读取当前订阅生成的工作文件，历史订阅的端口不能作为候选。
  async function partyFile() {
    const root = clashPartyDataDirectory()
    const app = await fs.readFile(path.join(root, 'config.yaml'), 'utf8').catch(() => '')
    if (/^diffWorkDir:\s*true\s*(?:#.*)?$/m.test(app)) {
      const profile = await fs.readFile(path.join(root, 'profile.yaml'), 'utf8').catch(() => '')
      const current = /^current:\s*['"]?([\w-]+)['"]?\s*(?:#.*)?$/m.exec(profile)?.[1]
      return current ? [path.join(root, 'work', current, 'config.yaml')] : []
    }
    return [path.join(root, 'work', 'config.yaml')]
  }
  return async (client: UpstreamClient) => {
    const home = os.homedir()
    const files = client === 'flclash' ? [path.join(flClashDataDirectory(), 'config.yaml'),
      ...(process.platform === 'darwin' ? [path.join(home, 'Library/Containers/com.follow.clash/Data/Library/Application Support/com.follow.clash/config.yaml')] : [])]
      : client === 'clash-verge-rev' ? [path.join(clashVergeDataDirectory(), 'clash-verge.yaml')]
      : client === 'clash-party' ? await partyFile()
      : client === 'clash-for-windows' ? [path.join(home, '.config/clash/config.yaml')]
      : client === 'mihomo' ? [path.join(home, '.config/mihomo/config.yaml'), path.join(home, '.config/clash/config.yaml')] : []
    for (const file of files) { const result = await read(file); if (result) return result }
    return undefined
  }
}
export type DiscoverUpstreams = () => Promise<UpstreamCandidate[]>

/** 单次只读快照按需共享。后台轮询与新代理连接共用结果，手动模式和离线恢复都不触发系统探测。 */
export function createUpstreamDiscovery(): DiscoverUpstreams {
  if (process.env.APPROUTE_TEST_SANDBOX || !['win32', 'darwin'].includes(process.platform)) return async () => []
  const snapshot = process.platform === 'win32' ? windowsSnapshot() : macSnapshot
  const readConfig = clientConfigReader()
  let cached: UpstreamCandidate[] = [], expires = 0
  let inFlight: Promise<UpstreamCandidate[]> | undefined
  async function detect() {
    const { listeners, ports } = await snapshot()
    const clients = [...new Set(listeners.map(item => item.client))]
    const configs = Object.fromEntries(await Promise.all(clients.map(async client => [client, await readConfig(client)])))
    return findUpstreams(listeners, ports, configs)
  }
  return () => {
    if (performance.now() < expires) return Promise.resolve(cached)
    inFlight ??= detect().catch(() => []).then(result => { cached = result; expires = performance.now() + 3500; return result }).finally(() => { inFlight = undefined })
    return inFlight
  }
}
