import { useEffect, useState } from 'react'
import { Alert, App, Button, Collapse, Descriptions, Drawer, Empty, InputNumber, Select, Space, Tabs, Tag, Typography } from 'antd'
import type { IntegrationStatus } from '../../shared/integration'
import { upstreamClientNames, type UpstreamMode } from '../../shared/upstream'
import { t } from '../i18n'
import { integrationRequest } from '../hooks/useRoutingIntegration'
import { settingsError } from '../settingsError'
import { currentUpstreamLabel, localLimits, upstreamExplanation, windowsInstructions, windowsRecovery } from '../localEndpoint'
import { DiagnosticReportTime } from './DiagnosticReportTime'
import type { NetworkDiagnostics } from '../hooks/useNetworkDiagnostics'

export function LocalRoutingSettings({ status, open, onOpen, refresh, busy, diagnostics, tab, setTab }: {
  status: IntegrationStatus; open: boolean; onOpen: (open: boolean) => void; refresh: () => Promise<unknown>; busy: boolean; diagnostics: NetworkDiagnostics; tab: string; setTab: (value: string) => void
}) {
  const local = status.localRouting!
  const savedMode = local.upstream?.mode ?? (local.upstreamPort ? 'manual' : 'auto')
  const savedPort = savedMode === 'manual' ? local.upstreamPort : undefined
  const [mode, setMode] = useState<UpstreamMode>(savedMode)
  const [port, setPort] = useState<number | null>(savedPort ?? null)
  const clients = new Set(local.upstream?.candidates ?? [])
  if (savedMode !== 'auto' && savedMode !== 'manual') clients.add(savedMode)
  if (mode !== 'auto' && mode !== 'manual') clients.add(mode)
  const dirty = mode !== savedMode || mode === 'manual' && port !== savedPort
  const [working, setWorking] = useState(false), [error, setError] = useState('')
  const { message, modal } = App.useApp()
  useEffect(() => { if (open) { setMode(savedMode); setPort(savedPort ?? null); setError('') } }, [open, savedMode, savedPort])
  async function save() {
    setWorking(true); setError('')
    try {
      await integrationRequest('upstream', { mode, ...(mode === 'manual' && port !== null ? { port } : {}), revision: status.revision })
      await refresh(); void message.success(t('本地入口设置已保存。')); onOpen(false)
    } catch (e) { setError(settingsError(e, '保存失败，请重试。')) }
    finally { setWorking(false) }
  }
  function stop() {
    modal.confirm({ title: t('停用全部本地入口？'), content: t(local.windows ? windowsRecovery : '请先在已接入的应用中恢复原代理设置，然后关闭本地入口。'), okText: t('停用入口'), cancelText: t('取消'), okButtonProps: { danger: true },
      onOk: async () => {
        try { await integrationRequest('recover', {}); await refresh(); void message.success(t('本地入口已停用')) }
        catch (e) { setError(settingsError(e, '恢复失败')); throw e }
      } })
  }
  const listening = local.entries.filter(entry => entry.listening).length
  const forwarded = local.entries.filter(entry => entry.lastForwardedAt).length
  return <Drawer open={open} onClose={() => { if (!working) onOpen(false) }} closable={!working} maskClosable={!working} keyboard={!working} title={t('连接详情与恢复')} size={580}
    footer={<div className="drawer-footer"><Button disabled={working} onClick={() => onOpen(false)}>{t('关闭')}</Button></div>}>
    {error && <Alert type="error" showIcon title={error} />}
    <Tabs activeKey={tab} onChange={setTab} items={[
      { key: 'overview', label: t('连接概况'), children: <>
        <div className="connection-hero"><span className="eyebrow">AppRoute</span><h2>{t('本地分流入口')} <Tag color={status.connected ? 'success' : 'error'}>{t(status.connected ? '已就绪' : '未连接')}</Tag></h2>
          <p>{t(local.windows ? windowsInstructions : localLimits)}</p></div>
        <div className="connection-node"><span className="eyebrow">{t('上游代理客户端')}</span><strong>{currentUpstreamLabel(local)}</strong>
          <small>{t('使用上游的入口将新连接交给此地址，节点由代理客户端决定。')}</small></div>
      </> },
      { key: 'upstream', label: t('入口设置'), children: <div className="detail-section">
      <h3>{t('上游代理客户端')}</h3>
      <p role="status">{currentUpstreamLabel(local)}{local.upstream?.source === 'system' && ' · ' + t('系统代理')}</p>
      <p>{t(upstreamExplanation)}</p>
      <Space wrap>
        <Select aria-label={t('选择上游方式')} value={mode} style={{ minWidth: 155 }} disabled={working} onChange={setMode}
          options={[{ value: 'auto', label: t('自动识别') }, ...[...clients].map(value => ({ value, label: t(upstreamClientNames[value]) })), { value: 'manual', label: t('手动指定端口') }]} />
        {mode === 'manual' && <><label htmlFor="upstream-port">127.0.0.1</label><InputNumber id="upstream-port" aria-label={t('HTTP 代理端口')} value={port} min={1} max={65535} precision={0} onChange={setPort} /></>}
        <Button type="primary" loading={working} disabled={busy || !dirty || mode === 'manual' && !port} onClick={() => void save()}>{t('保存')}</Button>
      </Space>
      </div> },
      { key: 'rules', label: t('规则与验证'), children: <>
        <div className="detail-section"><h3>{t('应用规则')}</h3><Descriptions size="small" column={1} items={[
          { key: 'managed', label: t('已管理应用'), children: status.managed.length },
          { key: 'listening', label: t('正在监听的入口'), children: listening },
          { key: 'forwarded', label: t('有转发记录的入口'), children: forwarded },
        ]} /></div>
        <Collapse items={[{ key: 'managed', label: t('已管理应用'), children: status.managed.length
          ? status.managed.map(app => <div key={app.id} className="managed-rule-line"><span>{app.name}</span><Tag>{t(app.mode === 'direct' ? '直接联网' : '使用上游')}</Tag></div>)
          : <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description={t('尚未创建应用入口。')} /> }]} />
        {!!local.legacyCount && <p className="secondary-copy">{t('保留了旧版的 {0} 条应用记录，本版不会自动导入。', [local.legacyCount])}</p>}
      </> },
      { key: 'recovery', label: t('恢复与诊断'), children: <>
        <div className="detail-section"><h3>{t('离线恢复')} <Tag color={status.recoveryReady ? 'success' : 'default'}>{t(status.recoveryReady ? '已准备' : '尚未准备')}</Tag></h3>
          <p>{t(local.windows ? windowsRecovery : '请先在已接入的应用中恢复原代理设置，然后关闭本地入口。')}</p>
          {status.recoveryReady && <Typography.Text className="break-text" code copyable>{status.recoveryPath}</Typography.Text>}
        </div>
        <DiagnosticReportTime diagnostics={diagnostics} />
        {diagnostics.checks.map(item => <div className="managed-rule-line" key={item.name}><div><strong>{t(item.name)}</strong><p>{t(item.detail)}</p></div><Tag color={item.ok ? 'success' : 'warning'}>{t(item.ok ? '通过' : '需检查')}</Tag></div>)}
        <Space wrap><Button disabled={busy || working} loading={diagnostics.busy} onClick={() => void diagnostics.run()}>{t('网络自检')}</Button>
          <Button danger disabled={busy || working || (!local.entries.length && !status.dataIssue)} onClick={stop}>{t('停用全部本地入口')}</Button></Space>
      </> },
    ]} />
  </Drawer>
}
