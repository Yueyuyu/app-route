import { processPathKey } from '../shared/applicationIdentity.ts'
import type { Application } from '../shared/application.ts'
import type { IntegrationStatus, ManagedApplication } from '../shared/integration.ts'

/** 迁移只保留真实应用资料；历史示例和未应用的草稿选项绝不重放到网络。 */
export function migrateInventory(value: unknown): Application[] {
  if (!value || typeof value !== 'object' || !Array.isArray((value as { applications?: unknown }).applications)) return []
  return (value as { applications: Application[] }).applications.filter(app => app && ['scan', 'manual'].includes(app.source) && typeof app.id === 'string' && typeof app.name === 'string' && Array.isArray(app.processes) && app.processes.every(p => typeof p === 'string'))
    .map(app => ({ ...app, mode: 'rule', processPaths: undefined, processWarnings: undefined }))
}
export function managedFor(app: Application, managed: ManagedApplication[] = []) {
  return managed.find(item => item.id === app.id || Boolean(app.path && item.processPaths?.some(p => processPathKey(p) === processPathKey(app.path!))))
}
export function inventoryWithRouting(inventory: Application[], status?: IntegrationStatus): Application[] {
  const byId = new Map<string, { application: Application; priority: number }>()
  for (const app of inventory) {
    const managed = managedFor(app, status?.managed)
    const application = { ...app, mode: managed?.mode ?? 'rule', ...(managed ? { id: managed.id, processes: managed.processes, processPaths: managed.processPaths, processWarnings: managed.processWarnings } : {}) } as Application
    // 主程序及辅助程序可能各有开始菜单入口；同一分流记录只占一行，优先保留主程序资料。
    const priority = managed ? app.id === managed.id ? 2 : app.path && managed.processPaths?.[0] && processPathKey(app.path) === processPathKey(managed.processPaths[0]) ? 1 : 0 : 0
    const existing = byId.get(application.id)
    if (!existing || priority > existing.priority) byId.set(application.id, { application, priority })
  }
  const applications = [...byId.values()].map(item => item.application)
  for (const managed of status?.managed ?? []) if (!applications.some(app => app.id === managed.id)) applications.push({ ...managed, source: 'manual', category: '已管理应用', path: managed.processPaths?.[0] })
  return applications
}
export const noEndpointTraffic = '已保存联网方式，这个入口还没有成功转发记录。已填好代理地址的应用可以刷新或重新播放，再查看状态。'
export function routingPresentation(app: Application, status?: IntegrationStatus): { label: string; detail: string; color: string } {
  if (status?.localRouting) {
    const entry = status.localRouting.entries.find(item => item.id === app.id)
    if (!status.connected || status.dataIssue) return { label: '尚未确认', detail: '本地分流服务不可用。', color: 'error' }
    if (!entry) return { label: '未接入', detail: '应用继续使用原有网络设置。', color: 'default' }
    if (!entry.listening) return { label: '入口不可用', detail: '端口被占用或不可用', color: 'error' }
    if (entry.processRoute && !entry.processRoute.active) return { label: '进程分流未启用', detail: status.localRouting.windows?.message ?? '请检查 Windows 分流组件。', color: 'error' }
    if (app.mode === 'proxy' && status.localRouting.upstream && !status.localRouting.upstreamPort) {
      const ambiguous = status.localRouting.upstream.state === 'ambiguous'
      return { label: ambiguous ? '选择代理客户端' : '等待代理客户端', detail: ambiguous ? '请在入口设置中选择要跟随的客户端。' : '客户端就绪后，新连接会自动使用它。', color: ambiguous ? 'warning' : 'blue' }
    }
    if (entry.processRoute) return entry.processRoute.evidence ? { label: '已验证进程连接', detail: '已观察到此应用通过所选出口收到数据。', color: 'success' } : { label: '已应用，待新连接', detail: '刷新应用或重新播放后，可在详情查看验证结果。', color: 'blue' }
    return entry.lastForwardedAt ? { label: '入口已转发', detail: '记录只证明该端口转发过流量，无法据此识别进程或远端节点。', color: 'success' }
      : { label: '尚无转发记录', detail: noEndpointTraffic, color: 'blue' }
  }
  if (!status?.connected) return { label: '尚未确认', detail: '等待连接 Clash Party，未修改联网方式。', color: 'default' }
  if (status.untrackedRuleCount || status.dataIssue) return { label: '状态待核对', detail: '内核存在历史 AppRoute 规则，但缺少管理记录，无法确认该应用的当前分流。请查看连接详情。', color: 'warning' }
  const managed = managedFor(app, status.managed)
  if (!managed) return { label: '沿用原有规则', detail: '没有 AppRoute 专属规则。', color: 'default' }
  if (!status.rulesLoaded) {
    if (status.activeClient?.id === 'flclash') {
      return { label: '待同步规则', detail: '已连接 FlClash，点击上方“立即同步规则”即可将已保存的分流规则加载到当前内核。', color: 'warning' }
    }
    return { label: '规则异常', detail: '运行规则与保存的设置不一致，请检查或恢复。', color: 'error' }
  }
  if (status.pending) return { label: '自动检查中', detail: '独立恢复守护已启动，检查失败会自动恢复。', color: 'processing' }
  if (managed.temporary && Date.parse(managed.temporary.expiresAt) <= Date.now()) return { label: '到期待恢复', detail: '临时期限已到，后台正在核对恢复。无法验证时保留当前设置，请在应用详情查看。', color: 'warning' }
  if (status.uncoveredProcesses?.some(item => item.applicationId === managed.id)) return { label: '发现新的辅助进程', detail: '正在核对进程归属并补充规则；未识别的流量暂时沿用原有规则。', color: 'warning' }
  const outlet = managed.mode === 'proxy' ? status.outlets?.[managed.target ?? ''] : undefined
  if (outlet?.kind === 'direct') return { label: '代理组当前直连', detail: '跟随组当前选择了 DIRECT，并未经过远端代理节点。', color: 'warning' }
  if (outlet?.kind === 'missing') return { label: '代理组已失效', detail: managed.missingTargetAction === 'block' ? '组消失后拒绝匹配的新连接，请重新选择代理组。' : '组消失后沿用原有规则，请重新选择代理组。', color: 'error' }
  if (outlet?.health === 'unhealthy') return { label: '节点探测失败', detail: '代理组仍存在；手动组需要换节点，自动组由 Mihomo 继续探测。', color: 'warning' }
  if (outlet?.kind === 'reject' || outlet?.kind === 'unknown') return { label: '代理组待检查', detail: '当前出口不可用或尚未确认，请检查 Clash Party 的组内选择或网络自检。', color: 'warning' }
  const evidence = status.evidence.filter(item => item.applicationId === managed.id)
  const observation = status.observations?.[managed.id]
  const count = observation?.connectionCount ?? evidence.length
  if (observation ? observation.matchedCount < count : evidence.some(item => !item.matched)) return { label: '连接不符合设置', detail: '已观察到不符合当前规则的新连接，请检查或恢复。', color: 'error' }
  if (count && (observation?.allUseOldNode ?? evidence.every(item => item.usesCurrentNode === false))) return { label: '等待新节点连接', detail: '当前观察到的连接仍用其他节点；已有连接不会强制断开，新建连接交给组当前选择。', color: 'warning' }
  if (count) return { label: '已验证新连接', detail: `已验证 ${(observation?.processes ?? [...new Set(evidence.map(item => item.process))]).join('、')} 的 ${count} 条新连接；其余进程仍待观测。`, color: 'success' }
  return { label: '规则已就绪', detail: '规则已写入并在内核加载，尚未观察到新连接。打开应用并建立新连接后才能验证实际出口；现有连接不会自动切换。', color: 'blue' }
}
