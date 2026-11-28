export type ProxyClientId = 'clash-party' | 'flclash' | 'clash-verge-rev'
export type ProxyClientSelection = 'auto' | ProxyClientId
export type ProxyClientRoutingSupport = 'full' | 'inspect-only' | 'needs-controller' | 'offline'

export interface DetectedProxyClient {
  id: ProxyClientId
  name: string
  installed: boolean
  running: boolean
  apiReachable: boolean
  routingSupport: ProxyClientRoutingSupport
  version?: string
  mode?: string
  controllerHint?: string
  note: string
}
