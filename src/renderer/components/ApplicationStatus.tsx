import { formatDateTime, t } from '../i18n'
import { Button, Popover, Tooltip } from 'antd'
import { ClockCircleOutlined } from '@ant-design/icons'
import { managedFor, routingPresentation } from '../../core/applicationInventory'
import type { PendingRoute } from '../../core/routingQueue'
import type { IntegrationStatus } from '../../shared/integration'
import type { Application } from '../types'

export function ApplicationStatus({ application, status, pending, failure, onDetails }: {
  application: Application; status?: IntegrationStatus; pending?: PendingRoute; failure?: string; onDetails?: () => void
}) {
  const state = routingPresentation(application, status)
  const managed = managedFor(application, status?.managed)
  const temporary = managed?.temporary
  const obs = managed ? status?.observations?.[managed.id] : undefined
  const latestEvidence = managed ? status?.evidence.find(item => item.applicationId === managed.id) : undefined
  const label = pending ? pending.phase === 'queued' ? t("等待应用") : t("正在应用") : failure ? t("应用失败") : t(state.label)
  const detail = pending ? pending.phase === 'queued' ? t("已加入队列，可继续选择。同一应用以最后一次选择为准。") : t("正在应用并检查，失败会恢复上一版。可以继续选择其他应用。") : t(failure ?? state.detail)

  const tone = pending ? 'is-ready'
    : failure || state.color === 'error' ? 'is-error'
    : state.color === 'success' ? 'is-verified'
    : state.color === 'warning' ? 'is-warning'
    : state.color === 'blue' ? 'is-ready' : ''

  const liveTip = obs && obs.connectionCount > 0
    ? t("当前 {0} 条活跃连接 · 实际出口：{1}", [obs.connectionCount, latestEvidence?.node ?? latestEvidence?.outbound ?? '—'])
    : detail

  return <Popover trigger="click" title={label} content={<div className="help-popover">
    <p>{detail}</p>
    {obs && obs.connectionCount > 0 && <p><strong>{t("当前 {0} 条活跃连接 · 实际出口：{1}", [obs.connectionCount, latestEvidence?.node ?? latestEvidence?.outbound ?? '—'])}</strong></p>}
    {temporary && <p>{t('恢复时间：{0}', [formatDateTime(temporary.expiresAt)])}</p>}
    {onDetails && <Button type="link" size="small" onClick={onDetails}>{t("查看应用详情")}</Button>}
  </div>}>
    <Tooltip title={liveTip}>
      <button className="routing-status-button" aria-label={t("{0}：{1}，查看说明", [application.name, label])}>
        <span className={`routing-status-pill ${tone}`}>
          {(tone === 'is-verified' || tone === 'is-ready' || tone === 'is-warning' || tone === 'is-error') && <i className="pill-dot" />}
          <span>{label}{obs && obs.connectionCount > 0 && tone === 'is-verified' ? ` · ${obs.connectionCount}` : ''}</span>
        </span>
        {temporary && <ClockCircleOutlined aria-label={t('临时分流')} />}
      </button>
    </Tooltip>
  </Popover>
}
