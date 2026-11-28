/** 独立入口的上游选择。名称只代表数据端口的所有者。 */
export const upstreamClientNames = {
  flclash: 'FlClash', 'clash-party': 'Clash Party', 'clash-verge-rev': 'Clash Verge Rev',
  'clash-for-windows': 'Clash for Windows', 'system-http': '系统 HTTP 代理', mihomo: 'Mihomo / Clash', neptune: 'Neptune',
} as const
export type UpstreamClient = keyof typeof upstreamClientNames
export type UpstreamMode = 'auto' | 'manual' | UpstreamClient
export function isUpstreamClient(value: unknown): value is UpstreamClient {
  return typeof value === 'string' && Object.hasOwn(upstreamClientNames, value)
}
export interface UpstreamStatus {
  mode: UpstreamMode
  state: 'ready' | 'unavailable' | 'ambiguous'
  source?: 'system' | 'client' | 'manual'
  client?: UpstreamClient
  port?: number
  candidates: UpstreamClient[]
}
