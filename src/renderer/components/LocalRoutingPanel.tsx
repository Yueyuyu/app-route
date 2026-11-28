import { useEffect, useState } from 'react'
import { Alert, Button } from 'antd'
import type { IntegrationStatus } from '../../shared/integration'
import { upstreamClientNames } from '../../shared/upstream'
import { t } from '../i18n'
import { currentUpstreamLabel } from '../localEndpoint'
import type { NetworkDiagnostics } from '../hooks/useNetworkDiagnostics'
import { BrandMark } from './Brand'
import { HelpTip } from './HelpTip'
import { RoutingOverviewCards } from './RoutingOverviewCards'
import { deferredFeature } from './deferredFeature'

const LocalRoutingSettings = deferredFeature(() => import('./LocalRoutingSettings').then(module => ({ default: module.LocalRoutingSettings })))

export function LocalRoutingPanel({ status, open, onOpen, refresh, busy, applicationCount, diagnostics, tab, setTab }: {
  status: IntegrationStatus; open: boolean; onOpen: (open: boolean) => void; refresh: () => Promise<unknown>; busy: boolean
  applicationCount: number; diagnostics: NetworkDiagnostics; tab: string; setTab: (tab: string) => void
}) {
  const local = status.localRouting!
  const upstream = local.upstream
  const [visited, setVisited] = useState(false)
  useEffect(() => { if (open) setVisited(true) }, [open])
  function show(section: string) { setTab(section); onOpen(true) }
  const directCount = status.managed.filter(app => app.mode === 'direct').length
  const proxyCount = status.managed.filter(app => app.mode === 'proxy').length
  return <>
    <section className="routing-panel" aria-label={t('代理与网络状态')}>
      <div className="bento-grid">
        <div className="bento-card bento-hero">
          <div className="bento-hero-top">
            <div className="bento-pill-group"><span className="eyebrow">{t('上游代理客户端')}</span></div>
            <div className="routing-summary-actions">
              <Button size="small" onClick={() => show('upstream')}>{t('入口设置')}</Button>
              <Button size="small" type="text" onClick={() => show('overview')}>{t('连接详情')}</Button>
            </div>
          </div>
          <div className="bento-hero-body">
            <div className="bento-hero-identity">
              <div className="bento-hero-icon"><BrandMark size={26} /></div>
              <div className="bento-hero-copy">
                <div className="bento-hero-title">
                  <strong>{upstream?.client ? t(upstreamClientNames[upstream.client]) : currentUpstreamLabel(local)}</strong>
                  <HelpTip title={t('上游代理客户端')}>{t('使用上游的入口将新连接交给此地址，节点由代理客户端决定。')}</HelpTip>
                </div>
                <div className="bento-hero-sub">{t(upstream?.mode === 'manual' ? '手动指定端口' : upstream?.mode && upstream.mode !== 'auto' ? '跟随指定客户端' : '自动识别')}</div>
              </div>
            </div>
            <div className="bento-hero-exits">
              <button type="button" className="exit-chip proxy" onClick={() => show('upstream')}>
                <span className="exit-chip-label"><i className="legend-dot proxy" />{t('使用上游')}</span>
                <span className="exit-chip-meta">{local.upstreamPort ? '127.0.0.1:' + local.upstreamPort : t('待连接')}</span>
              </button>
              <div className="exit-chip direct"><span className="exit-chip-label"><i className="legend-dot direct" />{t('本地直连')}</span><span className="exit-chip-meta">DIRECT</span></div>
            </div>
          </div>
        </div>
        <RoutingOverviewCards applicationCount={applicationCount} directCount={directCount} proxyCount={proxyCount} local diagnostics={diagnostics}
          recoveryReady={Boolean(status.recoveryReady)} busy={busy} onRecover={() => show('recovery')}
          onDiagnose={() => { show('recovery'); void diagnostics.run() }} />
      </div>
      {(status.warning || !status.connected) && <Alert className="compact-alert" type="warning" showIcon title={t(status.warning || '连接已中断，以下保留最近一次读取的记录。')} action={<Button size="small" onClick={() => void refresh()}>{t('重试')}</Button>} />}
    </section>
    {(visited || open) && <LocalRoutingSettings status={status} open={open} onOpen={onOpen} refresh={refresh} busy={busy} diagnostics={diagnostics} tab={tab} setTab={setTab} />}
  </>
}
