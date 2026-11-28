import type { IntegrationStatus } from '../shared/integration'
import { upstreamClientNames } from '../shared/upstream'
import { t } from './i18n'

export const localModeLabels = { rule: '未接入', direct: '直接联网', proxy: '使用上游' } as const
export const entryInstruction = '把下面的地址填进这个应用自己的 HTTP 代理设置，然后刷新或重新播放。localhost 和 127.0.0.1 应加入该应用的绕过列表。'
export const windowsInstructions = '在列表中选择联网方式后，Windows 会把该应用的新连接交给 AppRoute。首次启用需要管理员确认。'
export const windowsRecovery = '恢复网络会撤销 AppRoute 的进程分流。手动填过代理地址的应用还需要恢复原代理设置。'
export const localLimits = '应用需要支持单独设置 HTTP 代理。找不到这个设置时，只在 AppRoute 里点击联网方式无法接管它的流量。'
export const upstreamExplanation = '启动代理客户端后会自动识别。多个客户端同时可用时优先跟随系统代理，也可以按名称选择。'
export function currentUpstreamLabel(local: NonNullable<IntegrationStatus['localRouting']>) {
  const u = local.upstream
  if (u?.port && u.client) return t(upstreamClientNames[u.client]) + ' · 127.0.0.1:' + u.port
  if (local.upstreamPort) return t('手动指定端口') + ' · 127.0.0.1:' + local.upstreamPort
  if (u?.state === 'ambiguous') return t('请选择要跟随的客户端')
  if (u?.mode && u.mode !== 'auto' && u.mode !== 'manual') return t('等待 {0} 启动', [t(upstreamClientNames[u.mode])])
  return t('等待代理客户端')
}
