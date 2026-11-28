import { Typography } from 'antd'
import { noEndpointTraffic } from '../../core/applicationInventory'
import type { IntegrationStatus } from '../../shared/integration'
import { currentUpstreamLabel, entryInstruction, localLimits } from '../localEndpoint'
import { formatDateTime, t } from '../i18n'

export function LocalEntry({ status, id }: { status: IntegrationStatus; id: string }) {
  const local = status.localRouting!
  const entry = local.entries.find(item => item.id === id)
  if (!entry) return <p className="secondary-copy">{t('应用继续使用原有网络设置。')}</p>
  if (entry.processRoute) {
    const route = entry.processRoute, evidence = route.evidence
    return <div className="detail-section">
      <h3>{t('Windows 按应用分流')}</h3>
      <p role="status">{t(!route.active ? '进程分流未启用' : evidence ? '已验证进程连接' : '已应用，待新连接')}</p>
      {evidence && <p>{evidence.process} · PID {evidence.pid} · {evidence.protocol} · {t(evidence.mode === 'direct' ? '直接联网' : '使用上游')} · {formatDateTime(evidence.at)}</p>}
      {route.active && <p className="secondary-copy">{t(route.udp === 'blocked' ? '当前上游无法转发 UDP，该应用的远程 UDP 已暂停。' : '设置对新连接生效。')}</p>}
    </div>
  }
  const waiting = !local.upstreamPort && status.managed.some(item => item.id === id && item.mode === 'proxy')
  return <div className="detail-section">
    <h3>{t('应用专用入口')}</h3>
    <p>{t(entryInstruction)}</p>
    <Typography.Text code copyable>{'127.0.0.1:' + entry.port}</Typography.Text>
    <p role="status">{!entry.listening ? t('端口被占用或不可用') : waiting ? currentUpstreamLabel(local) : entry.lastForwardedAt ? t('此入口最近转发成功：{0}', [formatDateTime(entry.lastForwardedAt)]) : t(noEndpointTraffic)}</p>
    <p className="secondary-copy">{t(localLimits)}</p>
    {entry.lastForwardedAt && <p className="secondary-copy">{t('记录只证明该端口转发过流量，无法据此识别进程或远端节点。')}</p>}
  </div>
}
