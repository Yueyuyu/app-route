/** Windows 进程规则与端口级观察分别记录。只有命中专用规则并有数据的连接才是进程证据。 */
export interface ProcessRouteEvidence { at: string; pid: number; process: string; protocol: 'TCP' | 'UDP'; mode: 'direct' | 'proxy'; received: number }
export interface ProcessRouteState { active: boolean; udp: 'direct' | 'upstream' | 'blocked'; evidence?: ProcessRouteEvidence }
export interface WindowsRoutingStatus { state: 'missing' | 'ready' | 'active' | 'unavailable'; message?: string }
