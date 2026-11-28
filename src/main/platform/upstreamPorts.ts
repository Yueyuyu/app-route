import type { UpstreamClient, UpstreamMode, UpstreamStatus } from '../../shared/upstream.ts'

export interface OwnedListener { pid: number; port: number; client: UpstreamClient }
export interface ClientPorts { http: number[]; excluded: number[] }
export interface UpstreamCandidate extends OwnedListener { system: boolean; rank: number }
export interface ResolvedUpstream extends UpstreamStatus { pid?: number }

export function localHttpPort(value: string): number | undefined {
  const match = /^(?:http:\/\/)?(?:127\.0\.0\.1|localhost):([1-9]\d{0,4})\/?$/i.exec(value.trim())
  if (match && Number(match[1]) <= 65535) return Number(match[1])
}
export function windowsProxyPorts(value: string): number[] {
  const parts = value.trim().split(';').map(part => part.trim()).filter(Boolean)
  const urls = parts.some(part => part.includes('=')) ? parts.flatMap(part => {
    const match = /^(?:http|https)\s*=\s*(.+)$/i.exec(part)
    return match ? [match[1]] : []
  }) : parts
  return [...new Set(urls.map(localHttpPort).filter((port): port is number => port !== undefined))]
}
export function macProxyPorts(text: string): number[] {
  const values = new Map(text.split('\n').flatMap(line => {
    const match = /^\s*(HTTP(?:S)?(?:Enable|Port|Proxy))\s*:\s*(.+?)\s*$/.exec(line)
    return match ? [[match[1], match[2]] as const] : []
  }))
  return ['HTTP', 'HTTPS'].flatMap(prefix => {
    if (values.get(prefix + 'Enable') !== '1') return []
    const port = localHttpPort(values.get(prefix + 'Proxy') + ':' + values.get(prefix + 'Port'))
    return port ? [port] : []
  })
}

/** 只接受运行配置顶层的 HTTP / mixed 监听。不从节点、控制 API 或纯 SOCKS 端口推断 HTTP 入口。 */
export function parseClientPorts(text: string): ClientPorts {
  const data: Record<string, number> = {}
  const excluded = new Set<number>()
  const seen = new Set<string>()
  for (const line of text.replace(/^\uFEFF/, '').split(/\r?\n/)) {
    const match = /^["']?(mixed-port|port|socks-port|redir-port|tproxy-port|external-controller(?:-tls)?|external-doh-server)["']?\s*:\s*["']?([^#'"]+?)["']?\s*(?:#.*)?$/.exec(line)
    if (!match) continue
    const [, key, raw] = match
    const value = raw.trim()
    const port = /^\d{1,5}$/.test(value) ? Number(value) : Number(/:(\d{1,5})(?:\/[^ ]*)?$/.exec(value)?.[1])
    if (key === 'mixed-port' || key === 'port') {
      if (seen.has(key)) { delete data[key]; continue }
      seen.add(key)
      if (/^\d{1,5}$/.test(value) && port > 0 && port <= 65535) data[key] = port
    } else if (port > 0 && port <= 65535) excluded.add(port)
  }
  return { http: [data['mixed-port'], data.port].filter(port => port && !excluded.has(port)), excluded: [...excluded] }
}
export function identifyProxyProcess(image: string, executable = ''): UpstreamClient | undefined {
  const name = image.toLowerCase().replace(/\.exe$/, '')
  if (/^flclash(?:core)?$/.test(name)) return 'flclash'
  if (/^(?:clash-verge(?:-rev)?|verge-mihomo(?:-alpha)?)$/.test(name)) return 'clash-verge-rev'
  if (/^(?:clash|mihomo)[ -]party$/.test(name)) return 'clash-party'
  if (/^neptune(?:core)?$/.test(name)) return 'neptune'
  if (name === 'clash for windows') return 'clash-for-windows'
  if (!/^(?:mihomo|clash)(?:$|[-_](?:meta|win|darwin|alpha|smart|amd|arm|premium|core).*)/.test(name)) return
  const dirs = executable.toLowerCase().replaceAll('\\', '/').split('/')
  if (dirs.some(dir => /^(?:(?:clash|mihomo)[ -]party)(?:\.app)?$/.test(dir))) return 'clash-party'
  if (dirs.some(dir => /^(?:clash[ -]verge(?:[ -]rev)?(?:\.app)?|io\.github\.clash-verge-rev\.clash-verge-rev)$/.test(dir))) return 'clash-verge-rev'
  if (dirs.some(dir => /^(?:clash for windows(?:\.app)?|clash_win.*)$/.test(dir)) || /^clash-win/.test(name)) return 'clash-for-windows'
  if (dirs.some(dir => /^(?:flclash(?:\.app)?|com\.follow\.clash)$/.test(dir))) return 'flclash'
  if (dirs.some(dir => /^neptune(?:\.app)?$/.test(dir))) return 'neptune'
  return 'mihomo'
}
export function findUpstreams(listeners: OwnedListener[], system: number[], configs: Partial<Record<UpstreamClient, ClientPorts>>): UpstreamCandidate[] {
  return listeners.flatMap(item => {
    if (item.client === 'system-http' && !system.includes(item.port)) return []
    const config = configs[item.client]
    if (config?.excluded.includes(item.port)) return []
    const rank = config?.http.indexOf(item.port) ?? -1
    const registered = system.includes(item.port)
    if (rank < 0 && (!registered || config !== undefined)) return []
    return [{ ...item, system: registered, rank: rank < 0 ? 2 : rank }]
  })
}
export function selectUpstream(candidates: UpstreamCandidate[], mode: Exclude<UpstreamMode, 'manual'>): ResolvedUpstream {
  const clients = [...new Set(candidates.map(item => item.client))].sort()
  const available = mode === 'auto' ? candidates : candidates.filter(item => mode === 'system-http' ? item.system : item.client === mode)
  const registered = available.filter(item => item.system)
  const pool = registered.length ? registered : available
  const result: ResolvedUpstream = { mode, candidates: clients, state: pool.length ? 'ambiguous' : 'unavailable' }
  if (!pool.length || pool.some(item => item.client !== pool[0].client || item.pid !== pool[0].pid)) return result
  const bestRank = Math.min(...pool.map(item => item.rank))
  const best = pool.filter(item => item.rank === bestRank)
  if (best.some(item => item.port !== best[0].port)) return result
  return { ...result, state: 'ready', client: best[0].client, pid: best[0].pid, port: best[0].port, source: registered.length ? 'system' : 'client' }
}
