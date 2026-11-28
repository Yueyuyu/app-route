import fs from 'node:fs/promises'
import path from 'node:path'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { clashPartyDataDirectory, clashVergeDataDirectory, flClashDataDirectory } from '../platform/paths.ts'
export { clashVergeDataDirectory, flClashDataDirectory } from '../platform/paths.ts'
import { endpointFromConfig, MihomoEndpointInspector } from './mihomoEndpointInspector.ts'
import { discoverPipe, MihomoRuntime } from './mihomoRuntime.ts'
import type { DetectedProxyClient, ProxyClientId, ProxyClientSelection } from '../../shared/proxyClient.ts'

async function pathExists(target: string): Promise<boolean> {
  return fs.access(target).then(() => true, () => false)
}

async function listRunningProcessNames(): Promise<Set<string>> {
  try {
    if (process.platform === 'win32') {
      const { stdout } = await promisify(execFile)('powershell.exe', [
        '-NoProfile', '-NonInteractive', '-Command',
        "[Console]::OutputEncoding=[System.Text.UTF8Encoding]::new($false); Get-Process -ErrorAction SilentlyContinue | Select-Object -ExpandProperty ProcessName | Sort-Object -Unique | ConvertTo-Json -Compress",
      ], { windowsHide: true, timeout: 4000, encoding: 'utf8' })
      const parsed = JSON.parse(stdout.trim() || '[]')
      const items = Array.isArray(parsed) ? parsed : typeof parsed === 'string' ? [parsed] : []
      return new Set(items.map(name => `${String(name).toLowerCase()}.exe`))
    }
    if (process.platform === 'darwin') {
      const { stdout } = await promisify(execFile)('ps', ['-axo', 'comm='], { timeout: 4000, encoding: 'utf8' })
      return new Set(stdout.split(/\r?\n/).map(line => path.basename(line.trim()).toLowerCase()).filter(Boolean))
    }
  } catch { /* 只读探测失败时不中断主流程。 */ }
  return new Set()
}

async function listWindowsPipes(): Promise<string[]> {
  if (process.platform !== 'win32') return []
  try { return await fs.readdir('\\\\.\\pipe\\') } catch { return [] }
}

async function readControllerEndpoint(configFile: string): Promise<{ port: number; secret?: string } | undefined> {
  try {
    const text = await fs.readFile(configFile, 'utf8')
    return endpointFromConfig(text)
  } catch { return undefined }
}

async function readFlClashControllerEndpoint(flClashRoot: string): Promise<{ port: number; secret?: string } | undefined> {
  try {
    const prefsText = await fs.readFile(path.join(flClashRoot, 'shared_preferences.json'), 'utf8')
    const parsed = JSON.parse(prefsText)
    const cfg = typeof parsed['flutter.config'] === 'string' ? JSON.parse(parsed['flutter.config']) : parsed['flutter.config']
    const patch = cfg?.patchClashConfig
    const controller = patch?.['external-controller']
    const match = typeof controller === 'string' && /^(?:127\.0\.0\.1|localhost|0\.0\.0\.0):(\d{1,5})$/.exec(controller.trim())
    if (match) {
      const port = Number(match[1])
      if (Number.isInteger(port) && port >= 1 && port <= 65535) {
        return { port, secret: typeof patch?.secret === 'string' ? patch.secret : undefined }
      }
    }
  } catch { /* 回退到 config.yaml */ }
  return readControllerEndpoint(path.join(flClashRoot, 'config.yaml'))
}

async function inspectHttpEndpoint(endpoint?: { port: number; secret?: string }) {
  if (!endpoint) return undefined
  const result = await new MihomoEndpointInspector(endpoint).inspect()
  return result.state === 'unavailable' ? undefined : result
}

export async function discoverProxyClients(options?: {
  partyRoot?: string
  flClashRoot?: string
  vergeRoot?: string
}): Promise<{ clients: DetectedProxyClient[]; activeClient?: DetectedProxyClient }> {
  const partyRoot = options?.partyRoot ?? clashPartyDataDirectory()
  const flClashRoot = options?.flClashRoot ?? flClashDataDirectory()
  const vergeRoot = options?.vergeRoot ?? clashVergeDataDirectory()

  const [runningProcesses, pipes, partyInstalled, flClashInstalled, vergeInstalled] = await Promise.all([
    listRunningProcessNames(),
    listWindowsPipes(),
    pathExists(partyRoot),
    pathExists(flClashRoot),
    pathExists(vergeRoot),
  ])

  const hasProcess = (...names: string[]) => names.some(name => runningProcesses.has(name.toLowerCase()))

  // 1. Clash Party
  const partyRunning = hasProcess('clash party.exe', 'clash party', 'mihomo-party.exe') || pipes.some(p => /^MihomoParty\\mihomo-(admin|user)-/.test(p))
  let partyApi = false
  let partyVersion: string | undefined
  let partyMode: string | undefined
  if (partyRunning) {
    try {
      const pipe = await discoverPipe()
      const rt = new MihomoRuntime(pipe)
      const [ver, cfg] = await Promise.all([rt.version(), rt.config()])
      partyApi = true
      partyVersion = ver.version
      partyMode = cfg.mode
    } catch { /* 保持只读探测结果。 */ }
  }
  const clashParty: DetectedProxyClient = {
    id: 'clash-party',
    name: 'Clash Party',
    installed: partyInstalled || partyRunning,
    running: partyRunning,
    apiReachable: partyApi,
    routingSupport: partyApi ? 'inspect-only' : 'offline',
    version: partyVersion,
    mode: partyMode,
    note: partyApi ? '已读取客户端状态。'
      : partyInstalled ? '已安装，当前未运行。' : '未检测到 Clash Party 数据目录。',
  }

  // 2. FlClash
  const flClashPipe = pipes.find(p => /^FlClashCore_/.test(p))
  const flClashRunning = hasProcess('flclash.exe', 'flclashcore.exe', 'flclash') || Boolean(flClashPipe)
  const flEndpoint = await readFlClashControllerEndpoint(flClashRoot)
  const flInspection = flClashRunning ? await inspectHttpEndpoint(flEndpoint) : undefined
  const flClash: DetectedProxyClient = {
    id: 'flclash',
    name: 'FlClash',
    installed: flClashInstalled || flClashRunning,
    running: flClashRunning,
    apiReachable: Boolean(flInspection),
    routingSupport: !flClashRunning ? 'offline' : flInspection ? 'inspect-only' : 'needs-controller',
    version: flInspection?.version,
    controllerHint: flEndpoint ? `127.0.0.1:${flEndpoint.port}` : undefined,
    note: !flClashRunning
      ? (flClashInstalled ? '已检测到 FlClash 数据目录，当前未运行。' : '未检测到 FlClash。')
      : flInspection
        ? '已读取 FlClash 状态。'
        : 'FlClash 正在运行。AppRoute 的应用入口可使用其现有 HTTP 代理端口。',
  }

  // 3. Clash Verge Rev
  const vergePipe = pipes.find(p => /^verge-mihomo/i.test(p))
  const vergeRunning = hasProcess('clash-verge.exe', 'verge-mihomo.exe', 'clash verge') || Boolean(vergePipe)
  const vergeEndpoint = await readControllerEndpoint(path.join(vergeRoot, 'clash-verge.yaml')) ?? await readControllerEndpoint(path.join(vergeRoot, 'config.yaml'))
  const vergeInspection = vergeRunning ? await inspectHttpEndpoint(vergeEndpoint) : undefined
  const clashVerge: DetectedProxyClient = {
    id: 'clash-verge-rev',
    name: 'Clash Verge Rev',
    installed: vergeInstalled || vergeRunning,
    running: vergeRunning,
    apiReachable: Boolean(vergeInspection),
    routingSupport: !vergeRunning ? 'offline' : vergeInspection ? 'inspect-only' : 'needs-controller',
    version: vergeInspection?.version,
    controllerHint: vergeEndpoint ? `127.0.0.1:${vergeEndpoint.port}` : undefined,
    note: !vergeRunning
      ? (vergeInstalled ? '已检测到 Clash Verge Rev 数据目录，当前未运行。' : '未检测到 Clash Verge Rev。')
      : vergeInspection
        ? '已自动识别运行中的 Clash Verge Rev 与 Mihomo 控制接口（只读能力探测）。'
        : '已自动识别运行中的 Clash Verge Rev，未检测到开放的本地控制端口。',
  }

  const clients = [clashParty, flClash, clashVerge]
  const activeClient = pickActiveClient(clients, 'auto')
  return { clients, activeClient }
}

export function pickActiveClient(clients: DetectedProxyClient[], preferred: ProxyClientSelection = 'auto'): DetectedProxyClient | undefined {
  if (preferred !== 'auto') {
    const chosen = clients.find(item => item.id === preferred)
    if (chosen) return chosen
  }
  // 优先选择完整可用且正在运行的客户端，其次选择当前正在运行的任意客户端
  return clients.find(item => item.running && item.routingSupport === 'full')
    ?? clients.find(item => item.running && item.apiReachable)
    ?? clients.find(item => item.running)
    ?? clients.find(item => item.installed)
}

export function clientDisplayName(id?: ProxyClientId): string {
  if (id === 'flclash') return 'FlClash'
  if (id === 'clash-verge-rev') return 'Clash Verge Rev'
  return 'Clash Party'
}
