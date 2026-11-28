/** 独立入口的上游选择。名称只代表数据端口的所有者。 */
export const upstreamClientNames = {
  flclash: 'FlClash', 'clash-party': 'Clash Party', 'clash-verge-rev': 'Clash Verge Rev',
  'clash-for-windows': 'Clash for Windows', 'system-http': '系统 HTTP 代理', mihomo: 'Mihomo / Clash', neptune: 'Neptune',
} as const
export type UpstreamClient = keyof typeof upstreamClientNames
export type UpstreamMode = 'auto' | 'manual' | UpstreamClient
export interface UpstreamPreference { mode: UpstreamMode; port?: number }
export function validPort(value: unknown): value is number {
  return typeof value === 'number' && Number.isInteger(value) && value >= 1 && value <= 65535
}
export function validUpstreamPreference(input: unknown): input is UpstreamPreference {
  if (!input || typeof input !== 'object' || !('mode' in input)) return false
  const port = 'port' in input ? input.port : undefined
  return input.mode === 'manual' ? validPort(port) : (input.mode === 'auto' || isUpstreamClient(input.mode)) && port === undefined
}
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
