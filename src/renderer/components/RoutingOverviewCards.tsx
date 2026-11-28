import { Button } from 'antd'
import { SafetyCertificateOutlined } from '@ant-design/icons'
import type { NetworkDiagnostics } from '../hooks/useNetworkDiagnostics'
import { t } from '../i18n'

interface Props {
  applicationCount: number; directCount: number; proxyCount: number
  diagnostics: NetworkDiagnostics; recoveryReady: boolean; busy: boolean; local?: boolean
  onDiagnose: () => void; onRecover: () => void
}
export function RoutingOverviewCards({ applicationCount, directCount, proxyCount, diagnostics, recoveryReady, busy, local, onDiagnose, onRecover }: Props) {
  const configuredCount = directCount + proxyCount
  const proxyPercent = configuredCount ? Math.round(proxyCount / configuredCount * 100) : 0
  const directPercent = configuredCount ? 100 - proxyPercent : 0
  return <>
        <div className="bento-card bento-distribution">
          <div className="bento-card-header">
            <span className="eyebrow">{t(local ? '已选联网方式' : '专属分流占比')}</span>
            <span className="status-chip accent">{configuredCount} / {applicationCount}</span>
          </div>
          <div className="bento-metrics">
            <div><strong>{proxyCount}</strong><span>{t("代理")}</span></div>
            <span className="subtle">/</span>
            <div className="metric-direct"><strong>{directCount}</strong><span>{t("直连")}</span></div>
          </div>
          <div>
            <div className="bento-bar-track" aria-hidden="true">
              <div className="bento-bar-proxy" style={{ width: `${proxyPercent}%` }} />
              <div className="bento-bar-direct" style={{ width: `${directPercent}%` }} />
            </div>
            <div className="bento-bar-legend" style={{ marginTop: 6 }}>
              <span>● {t(local ? '使用上游' : '跟随代理组')}</span>
              <span>● {t("直接联网")}</span>
            </div>
          </div>
        </div>

        <div className="bento-card bento-recovery">
          <div className="bento-card-header">
            <span className="eyebrow">{t(local ? '离线恢复' : '独立恢复守护')}</span>
            <span className={`status-chip ${recoveryReady ? 'direct' : 'neutral'}`}>
              {recoveryReady ? t("已就绪") : t("待准备")}
            </span>
          </div>
          <div>
            <div className="bento-recovery-title">{recoveryReady ? t("离线恢复可用") : t("首次应用时自动准备")}</div>
            <div className="bento-recovery-sub">
              {diagnostics.checks.length
                ? t(diagnostics.staleReason ? "上次结果：通过 {0}/{1} 项" : "自检通过 {0}/{1} 项", [diagnostics.checks.filter(item => item.ok).length, diagnostics.checks.length])
                : t(local ? '查看本机入口的监听状态' : '独立守护防断网，失败自动回退')}
            </div>
          </div>
          <div className="bento-recovery-actions">
            <Button size="small" loading={diagnostics.busy} disabled={busy} onClick={onDiagnose}>{t("网络自检")}</Button>
            <Button size="small" className="soft-danger-btn" icon={<SafetyCertificateOutlined />} disabled={busy} onClick={onRecover}>{t("恢复网络")}</Button>
          </div>
        </div>
  </>
}
