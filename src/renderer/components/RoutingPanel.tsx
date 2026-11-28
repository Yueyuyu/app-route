import { deferredFeature } from './deferredFeature'
import { t, outletLabel } from '../i18n'
import { Alert, App, Button, Drawer, Tooltip } from 'antd'
import { ReloadOutlined, SafetyCertificateOutlined } from '@ant-design/icons'
import { useRef, useState } from 'react'
import type { AutomaticApplyResult, IntegrationStatus } from '../../shared/integration'
import type { NetworkDiagnostics } from '../hooks/useNetworkDiagnostics'
import { integrationRequest } from '../hooks/useRoutingIntegration'
import { settingsError } from '../settingsError'
import { ProxyStrategyDrawer } from './ProxyStrategyDrawer'
import { HelpTip } from './HelpTip'
import { RoutingOverviewCards } from './RoutingOverviewCards'
import { BrandMark } from './Brand'
import { strategyLabels, type ProxyStrategy } from '../../shared/proxyStrategy'
import type { Application } from '../types'

const ConnectionInspector = deferredFeature(() => import('./ConnectionInspector').then(module => ({ default: module.ConnectionInspector })))

interface Props {
  status?: IntegrationStatus; error: string; refresh: () => Promise<unknown>; busy: boolean
  setProxyStrategy: (value: ProxyStrategy, revision: string, missingTargetAction?: 'block' | 'original') => Promise<void>
  inspectionOpen: boolean; setInspectionOpen: (open: boolean) => void
  tab: string; setTab: (tab: string) => void; diagnostics: NetworkDiagnostics
  applications?: Application[]
  onOpenSettings?: () => void
}

export function RoutingPanel({ status, error, refresh, busy: applying, setProxyStrategy, inspectionOpen, setInspectionOpen, tab, setTab, diagnostics, applications = [], onOpenSettings }: Props) {
  const { modal, message } = App.useApp()
  const [working, setWorking] = useState('')
  const inspectionClose = useRef<HTMLButtonElement>(null)
  const busy = applying || diagnostics.busy
  const activeClient = status?.activeClient
  const clientName = activeClient?.name ?? 'Clash Party'
  const needsController = Boolean(!status?.connected && activeClient?.running && activeClient.routingSupport === 'needs-controller')
  const otherClientRunning = Boolean(!status?.connected && activeClient?.running && activeClient.id !== 'clash-party')
  const outlet = status?.proxyGroup ? status.outlets?.[status.proxyGroup] : undefined
  const currentNode = !status ? t("正在连接…")
    : status.connected ? (!status.proxyGroup ? t("尚未选择代理组") : outletLabel(outlet))
    : needsController ? t("需开启外部控制")
    : otherClientRunning ? t("只读检测中")
    : t("未连接")
  const nodeDelay = outlet?.delay && outlet.health === 'healthy' ? `${outlet.delay} ms` : undefined
  const validGroups = new Set((status?.groupChoices ?? []).map(group => group.name))
  const legacy = status?.managed.some(app => (app.mode === 'proxy' && app.target !== status.proxyGroup && !validGroups.has(app.target ?? '')) || app.domainExceptions?.some(item => item.mode === 'proxy' && item.target !== status.proxyGroup))
  const nodeWarning = outlet && (['direct', 'reject', 'missing', 'unknown'].includes(outlet.kind) || outlet.health === 'unhealthy')

  const proxyCount = applications.filter(app => app.mode === 'proxy').length
  const directCount = applications.filter(app => app.mode === 'direct').length
  async function run(action: string) {
    setWorking(action)
    try {
      if (action === 'diagnose') { if (await diagnostics.run()) { setTab('recovery'); setInspectionOpen(true) } }
      else if (action === 'sync-saved') {
        const result = await integrationRequest<AutomaticApplyResult>('sync-saved', { revision: status?.revision })
        void (result.outcome === 'applied' ? message.success(t(result.message)) : message.warning(t(result.message)))
      } else { const result = await integrationRequest<{ restored: boolean; message: string }>(action, {}); void (result.restored ? message.success(t(result.message)) : message.warning(t(result.message))) }
    } catch (e) { void message.error(t(settingsError(e, "操作失败"))) }
    finally { if (action !== 'diagnose') await refresh(); setWorking('') }
  }
  function recover() {
    modal.confirm({ title: t("恢复到 AppRoute 接管前的规则？"), content: <div className="confirmation-copy"><p>{t("停用所有 AppRoute 专属分流和自动策略，应用重新沿用 Clash Party 原有规则。")}</p><p>{t("保留原有订阅、代理组、系统代理和 TUN 设置。")}</p></div>, okText: t("恢复原有规则"), cancelText: t("取消"), okButtonProps: { danger: true }, onOk: () => run('recover') })
  }

  return <>
    <section className="routing-panel" aria-label={t("代理与网络状态")}>
      <div className="bento-grid">
        {/* Card 1: Hero Strategy & Multi-Client Engine Card */}
        <div className="bento-card bento-hero">
          <div className="bento-hero-top">
            <div className="bento-pill-group">
              <span className={`status-chip ${status?.connected || otherClientRunning ? 'accent' : 'neutral'}`}>
                <i className="chip-dot" />
                {t("引擎")}：{clientName}{activeClient?.running ? `（${t("自动识别")}）` : ''}
              </span>
              <span className={`status-chip ${status?.connected ? 'direct' : 'neutral'}`}>
                <i className="chip-dot" />
                {status?.connected ? t("内核已连接") : needsController ? t("需开启外部控制") : otherClientRunning ? t("已检测到运行中") : !status ? t("正在连接…") : t("未连接")}
              </span>
            </div>
            <div className="routing-summary-actions">
              <ProxyStrategyDrawer status={status} busy={busy || Boolean(working)} apply={setProxyStrategy} />
              <Button size="small" type="text" onClick={() => setInspectionOpen(true)}>{t("连接详情")}</Button>
            </div>
          </div>

          <div className="bento-hero-body">
            <div className="bento-hero-identity">
              <div className="bento-hero-icon"><BrandMark size={26} /></div>
              <div className="bento-hero-copy">
                <div className="bento-hero-title">
                  <Tooltip title={status?.proxyGroup ?? t("尚未设置代理组")}>
                    <strong>{status?.proxyGroup ?? t("尚未设置代理组")}</strong>
                  </Tooltip>
                  <span className="status-chip neutral">{t(strategyLabels[status?.proxyStrategy?.mode ?? 'existing'])}</span>
                  <HelpTip title={t("代理策略")}>
                    <p>{t(strategyLabels[status?.proxyStrategy?.mode ?? 'existing'])}{t("。只影响选择“跟随代理组”的应用。")}</p>
                    <p>{t("组当前选择与应用实际使用的节点分别显示。新连接跟随选择，旧连接不会强制断开。")}</p>
                  </HelpTip>
                </div>
                <div className="bento-hero-sub">
                  {t("支持单应用覆盖专属代理组")} · PROCESS-PATH
                </div>
              </div>
            </div>

            <div className="bento-hero-exits">
              <Tooltip title={currentNode}>
                <button type="button" className="exit-chip proxy" onClick={() => setInspectionOpen(true)}>
                  <span className="exit-chip-label">
                    <i className="legend-dot proxy" />
                    <span>{currentNode}</span>
                  </span>
                  {nodeDelay && <span className="exit-chip-meta">{nodeDelay}</span>}
                </button>
              </Tooltip>
              <div className="exit-chip direct">
                <span className="exit-chip-label">
                  <i className="legend-dot direct" />
                  <span>{t("本地直连")}</span>
                </span>
                <span className="exit-chip-meta">DIRECT</span>
              </div>
            </div>
          </div>
        </div>

        <RoutingOverviewCards applicationCount={applications.length} proxyCount={proxyCount} directCount={directCount}
          recoveryReady={Boolean(status?.recoveryReady)} diagnostics={diagnostics} busy={busy || Boolean(working)}
          onDiagnose={() => void run('diagnose')} onRecover={recover} />
      </div>

      {otherClientRunning ? (
        <Alert className="compact-alert" type="info" showIcon
          title={t("已自动识别运行中的 {0}", [clientName])}
          description={t(activeClient!.note)}
          action={<div style={{ display: 'flex', gap: 6 }}>{onOpenSettings && <Button size="small" onClick={onOpenSettings}>{t("多客户端设置")}</Button>}<Button size="small" onClick={() => void refresh()}>{t("重新检测")}</Button></div>} />
      ) : (error || !status?.connected ? (
        <Alert className="compact-alert" type="warning" showIcon
          title={error ? t("连接中断，请检查 Clash Party") : status ? t("尚未连接 Clash Party") : t("正在连接 Clash Party…")}
          action={<Button size="small" onClick={() => void refresh()}>{t("重试")}</Button>} />
      ) : null)}
      {status?.strategyWarning && <Alert className="compact-alert" type="warning" showIcon title={t(status.strategyWarning)} />}
      {Boolean(status?.untrackedRuleCount || status?.dataIssue) && <Alert className="compact-alert" type="warning" showIcon title={status?.dataIssue ? t("管理记录需要核对") : t("{0} 条历史规则仍在运行，管理记录缺失", [status!.untrackedRuleCount])} action={<Button size="small" onClick={() => setInspectionOpen(true)}>{t("查看详情")}</Button>} />}
      {status?.connected && status.mode !== 'rule' && <Alert className="compact-alert" type="warning" showIcon title={t("Clash Party 当前不是规则模式，应用分流可能不按预期执行。")} />}
      {legacy && <Alert className="compact-alert" type="warning" showIcon title={t("部分应用仍使用旧出口，请在代理策略中统一绑定。")} />}
      {nodeWarning && <Alert className="compact-alert" type="warning" showIcon title={outletLabel(outlet)} action={<Button size="small" onClick={() => setInspectionOpen(true)}>{t("查看原因")}</Button>} />}
      {status?.connected && status.managed.length > 0 && !status.rulesLoaded && !status.pending && (
        activeClient?.id === 'flclash' ? (
          <Alert className="compact-alert" type="warning" showIcon
            title={t("已保存的 {0} 个应用规则尚未同步到 FlClash", [status.managed.length])}
            action={<div style={{ display: 'flex', gap: 6 }}>
              <Button size="small" type="primary" loading={working === 'sync-saved'} disabled={busy || Boolean(working)} onClick={() => void run('sync-saved')}>{t("立即同步规则")}</Button>
              <Button size="small" onClick={() => setInspectionOpen(true)}>{t("检查")}</Button>
            </div>} />
        ) : (
          <Alert className="compact-alert" type="error" showIcon
            title={t("已保存规则与当前运行状态不一致")}
            action={<div style={{ display: 'flex', gap: 6 }}>
              <Button size="small" type="primary" loading={working === 'sync-saved'} disabled={busy || Boolean(working)} onClick={() => void run('sync-saved')}>{t("立即同步规则")}</Button>
              <Button size="small" onClick={() => setInspectionOpen(true)}>{t("检查")}</Button>
            </div>} />
        )
      )}
      {status?.connected && !status.proxyGroup && !status.managed.length && !status.untrackedRuleCount && !status.dataIssue && <div className="first-use-guide"><strong>{t('开始使用')}</strong><span>{t('① 确认 Clash Party 已连接')}</span><span>{t('② 需要代理时，先选择代理策略')}</span><span>{t('③ 在全部应用中选择联网方式')}</span></div>}
      {status?.pending?.recoveryRequired && <Alert type="error" showIcon title={t('恢复尚未确认，请运行网络自检或离线恢复。')} />}
      {status?.pending && !status.pending.recoveryRequired && <div className="transaction-progress" role="status">{t("正在自动检查 · 失败将恢复上一版设置")}</div>}
    </section>
    <Drawer title={t("连接详情与恢复")} open={inspectionOpen} onClose={() => setInspectionOpen(false)} size={580} afterOpenChange={visible => { if (visible) inspectionClose.current?.focus() }}
      footer={<div className="drawer-footer"><Button ref={inspectionClose} onClick={() => setInspectionOpen(false)}>{t("关闭")}</Button><Button icon={<ReloadOutlined />} loading={diagnostics.busy} disabled={busy || Boolean(working)} onClick={() => void run('diagnose')}>{t("网络自检")}</Button><Button danger disabled={busy || Boolean(working)} onClick={recover}>{t("恢复网络")}</Button></div>}>
      {inspectionOpen && <ConnectionInspector status={status} error={error} diagnostics={diagnostics} tab={tab} setTab={setTab} refresh={refresh} busy={busy || Boolean(working)} />}
    </Drawer>
  </>
}
