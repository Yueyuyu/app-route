import { useId, useRef, useState } from 'react'
import { Button, Popover } from 'antd'
import { CloseOutlined, RightOutlined, ReloadOutlined, UpOutlined } from '@ant-design/icons'
import type { IntegrationStatus } from '../../shared/integration'
import type { NetworkDiagnostics } from '../hooks/useNetworkDiagnostics'
import { outletLabel, t } from '../i18n'
import { upstreamClientNames } from '../../shared/upstream'
import { currentUpstreamLabel } from '../localEndpoint'
import { DiagnosticReportTime } from './DiagnosticReportTime'

interface Props {
  status?: IntegrationStatus; error: string; busy: boolean
  diagnostics: NetworkDiagnostics
  onDetails: (tab?: string) => void
}

export function ConnectionStatus({ status, error, busy, diagnostics, onDetails }: Props) {
  const [open, setOpen] = useState(false)
  const trigger = useRef<HTMLButtonElement>(null)
  const closeButton = useRef<HTMLButtonElement>(null)
  const panelId = useId()
  const activeClient = status?.activeClient
  const local = status?.localRouting
  const clientName = local?.upstream?.client ? t(upstreamClientNames[local.upstream.client]) : local || !status ? t('本地分流入口') : activeClient?.name ?? 'Clash Party'
  const needsController = Boolean(!status?.connected && activeClient?.running && activeClient.routingSupport === 'needs-controller')
  const otherRunning = Boolean(!status?.connected && activeClient?.running && activeClient.id !== 'clash-party')
  const state = error || status?.dataIssue ? 'error' : local ? (!status?.connected ? 'offline' : local.upstream?.client ? 'connected' : local.upstreamPort ? 'inspect' : 'offline') : status?.connected ? 'connected' : otherRunning ? 'inspect' : status ? 'offline' : 'connecting'
  const label = local ? t(error || status?.dataIssue ? '连接异常' : !status?.connected ? '未连接' : local.upstream?.client ? '已识别上游' : local.upstreamPort ? '手动指定端口' : local.upstream?.state === 'ambiguous' ? '请选择要跟随的客户端' : '等待代理客户端') : state === 'connected' ? t('内核已连接') : needsController ? t('需开启外部控制') : state === 'inspect' ? t('自动识别 · 运行中') : state === 'error' ? t('连接异常') : state === 'offline' ? t('未连接') : t('正在连接…')
  const outlet = status?.proxyGroup ? status.outlets?.[status.proxyGroup] : undefined
  function close() { setOpen(false); trigger.current?.focus() }
  function details(tab = 'overview') { setOpen(false); onDetails(tab) }
  return <Popover trigger="click" placement="topLeft" arrow={false} open={open} onOpenChange={setOpen} afterOpenChange={visible => { if (visible && open) closeButton.current?.focus() }} destroyOnHidden
    classNames={{ root: 'connection-popover' }} content={<section id={panelId} className="connection-quick" role="region" aria-label={t('连接概况')}
      onKeyDown={event => { if (event.key === 'Escape') { event.stopPropagation(); close() } }}>
      <div className="connection-quick-heading"><div><strong>{clientName}</strong><span><i className={`connection-dot ${state}`} />{label}</span></div><Button ref={closeButton} type="text" size="small" aria-label={t('关闭')} icon={<CloseOutlined />} onClick={close} /></div>
      <dl>
        {local ? <>
          <div><dt>{t('上游代理客户端')}</dt><dd>{currentUpstreamLabel(local)}</dd></div>
          <div><dt>{t('正在监听的入口')}</dt><dd>{local.entries.filter(entry => entry.listening).length} / {local.entries.length}</dd></div>
          <div><dt>{t('有转发记录的入口')}</dt><dd>{local.entries.filter(entry => entry.lastForwardedAt).length}</dd></div>
        </> : <><div><dt>{t('连接方式')}</dt><dd>{otherRunning ? t('自动识别探测') : t('本机控制接口')}</dd></div>
        <div><dt>{t('代理组')}</dt><dd>{status?.proxyGroup ?? t('尚未选择代理组')}</dd></div>
        <div><dt>{t('当前节点')}</dt><dd>{status?.connected && !error ? status.proxyGroup ? outletLabel(outlet) : '—' : t('等待连接')}</dd></div></>}
      </dl>
      {(error || (!status?.connected && (activeClient?.note || status?.warning))) && <p className="connection-quick-error" role="status">{t(error || activeClient?.note || status!.warning!)}</p>}
      <p className="connection-quick-note">{t(local ? '使用上游的入口将新连接交给此地址，节点由代理客户端决定。' : '连接状态来自内核控制接口；不代表所有节点都可用。')}</p>
      <DiagnosticReportTime diagnostics={diagnostics} />
      {diagnostics.checks.length > 0 && <button className="diagnostic-summary" onClick={() => details('recovery')}><span>{t(diagnostics.staleReason ? '上次结果：通过 {0}/{1} 项' : '自检通过 {0}/{1} 项', [diagnostics.checks.filter(check => check.ok).length, diagnostics.checks.length])}</span><RightOutlined /></button>}
      <div className="connection-quick-actions"><Button onClick={() => details()}>{t('查看详情')}</Button><Button icon={<ReloadOutlined />} loading={diagnostics.busy} disabled={busy} onClick={() => void diagnostics.run()}>{t('网络自检')}</Button></div>
    </section>}>
    <button ref={trigger} className="integration-status" data-state={state} aria-label={t('查看 {0} 连接状态', [clientName])} aria-expanded={open} aria-controls={open ? panelId : undefined}
      onKeyDown={event => { if (event.key === 'Escape') close() }}>
      <i className={`connection-dot ${state}`} />
      <span className="integration-status-copy"><strong>{clientName}</strong><span>{label}</span></span>
      <UpOutlined className="integration-status-chevron" />
    </button>
  </Popover>
}
