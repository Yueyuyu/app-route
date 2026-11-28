import { t } from '../i18n'
import { Button, Dropdown, Empty, Select, Table, Tooltip, Tag } from 'antd'
import { DeleteOutlined, InfoCircleOutlined, MoreOutlined, StarOutlined, StarFilled } from '@ant-design/icons'
import type { Key } from 'react'
import type { Application, RouteMode } from '../types'
import { ApplicationIcon } from './ApplicationIcon'
import { protectedProcessPath } from '../../shared/protectedApplications'
import { RouteSelector } from './RouteSelector'
import type { IntegrationStatus } from '../../shared/integration'
import { managedFor } from '../../core/applicationInventory'
import { applicationKey, isRecentlyDiscovered } from '../../core/applicationViews'
import { recommendRoutingForApplication } from '../../core/routingRecommendations'
import type { PendingRoute } from '../../core/routingQueue'
import { ApplicationStatus } from './ApplicationStatus'
import { HelpTip } from './HelpTip'

interface Props {
  applications: Application[]
  selected: Key[]
  setSelected: (keys: Key[]) => void
  changeMode: (ids: string[], mode: RouteMode, customTarget?: string) => void
  details: (app: Application) => void
  remove: (app: Application) => void
  clearFilters: () => void
  status?: IntegrationStatus
  busyIds: string[]
  pendingRoutes: Record<string, PendingRoute>
  failures: Record<string, string>
  loading: boolean
  favorites: string[]
  toggleFavorite: (app: Application) => void
  emptyDescription?: string
  groupBusy?: boolean
}

export function ApplicationTable({ applications, selected, setSelected, changeMode, details, remove, clearFilters, status, busyIds, pendingRoutes, failures, loading, favorites, toggleFavorite, emptyDescription, groupBusy }: Props) {
  const disabled = groupBusy || !status?.connected || Boolean(status.untrackedRuleCount || status.dataIssue) || (Boolean(status?.pending) && !busyIds.length)
  const groupChoices = status?.groupChoices ?? []
  const validGroups = new Set(groupChoices.map(item => item.name))

  const selector = (app: Application) => {
    if (status?.localRouting && (protectedProcessPath(app.path ?? '') || app.processes.some(protectedProcessPath))) return <span className="secondary-copy">{t('受保护程序')}</span>
    if (status?.untrackedRuleCount) {
      return <span className="secondary-copy">{t("待核对历史规则")}<HelpTip title={t("当前分流待核对")}>{t("Clash Party 仍有历史 AppRoute 规则，本机管理记录已为空。请先核对记录或在恢复网络中停用历史规则，再设置联网方式。")}</HelpTip></span>
    }
    const managed = managedFor(app, status?.managed)
    const endpoint = status?.localRouting?.entries.find(item => item.id === app.id)
    const currentMode = pendingRoutes[app.id]?.mode ?? app.mode
    const currentTarget = managed?.target ?? status?.proxyGroup
    const isLegacy = currentMode === 'proxy' && Boolean(currentTarget) && currentTarget !== status?.proxyGroup && !validGroups.has(currentTarget!)
    return <div className="route-control-group">
      <RouteSelector local={Boolean(status?.localRouting)} disabled={disabled} legacyProxy={isLegacy} pending={Boolean(pendingRoutes[app.id])} label={t("{0} 的连接方式", [app.name])} value={currentMode} onChange={(mode) => changeMode([app.id], mode)} />
      {endpoint && status?.localRouting?.windows && !endpoint.processRoute && currentMode !== 'rule'
        ? <Button size="small" type="link" disabled={disabled} onClick={() => changeMode([app.id], currentMode)}>{t('启用按应用分流')}</Button>
        : endpoint && !endpoint.processRoute && <Button size="small" type="link" onClick={() => details(app)}>{t(endpoint.lastForwardedAt ? '查看入口' : '如何接入')}</Button>}
      {currentMode === 'proxy' && groupChoices.length > 1 && (
        <Tooltip title={t("为此应用指定专属代理组")}>
          <Select
            size="small"
            className="app-group-override"
            aria-label={t("{0} 的专属代理组", [app.name])}
            disabled={disabled || Boolean(pendingRoutes[app.id])}
            value={currentTarget}
            onChange={(nextGroup) => changeMode([app.id], 'proxy', nextGroup)}
            options={groupChoices.map(group => ({ value: group.name, label: group.name }))}
          />
        </Tooltip>
      )}
    </div>
  }

  const feedback = (app: Application) => <ApplicationStatus application={app} status={status} pending={pendingRoutes[app.id]} failure={failures[app.id]} onDetails={() => details(app)} />

  return <Table<Application>
    className="application-table"
    rowKey="id"
    dataSource={applications}
    loading={loading && !applications.length}
    rowSelection={{ selectedRowKeys: selected, onChange: setSelected, columnWidth: 42, preserveSelectedRowKeys: true,
      getCheckboxProps: (app) => ({ disabled: Boolean(status?.localRouting && (protectedProcessPath(app.path ?? '') || app.processes.some(protectedProcessPath))), 'aria-label': t("选择 {0}", [app.name]) }) }}
    pagination={applications.length > 12 ? { pageSize: 12, showSizeChanger: false, hideOnSinglePage: true } : false}
    locale={{ emptyText: <Empty image={Empty.PRESENTED_IMAGE_SIMPLE} description={emptyDescription ?? t("没有找到匹配的应用")}>
      <Button onClick={clearFilters}>{t("查看全部应用")}</Button>
    </Empty> }}
    columns={[
      { title: t("应用"), key: 'name', render: (_, app) => {
        const managed = managedFor(app, status?.managed)
        const obs = managed ? status?.observations?.[managed.id] : undefined
        const hasLive = Boolean(obs && obs.connectionCount > 0)
        const rec = recommendRoutingForApplication(app)
        return <div>
          <button className="application-name" onClick={() => details(app)} aria-label={t("查看 {0} 详情", [app.name])}>
            <span className="application-icon-wrap">
              <ApplicationIcon name={app.name} icon={app.icon} application={app} />
              {hasLive && <Tooltip title={t("当前 {0} 条活跃连接", [obs!.connectionCount])}><span className="live-activity-dot" /></Tooltip>}
            </span>
            <span className="application-label">
              <strong>
                {app.name}
                {isRecentlyDiscovered(app) && <Tag color="blue">{t("新发现")}</Tag>}
                {rec && <Tooltip title={t(rec.reason)}><span className={`rec-tag ${rec.mode}`}>{t(rec.label)}</span></Tooltip>}
              </strong>
              <span className="process-label">{app.processes[0]}{app.processes.length > 1 && ` +${app.processes.length - 1}`}</span>
            </span>
          </button>
          <div className="compact-row-status">{feedback(app)}</div>
          <div className="mobile-route">{selector(app)}</div>
        </div>
      } },
      { title: t("状态"), key: 'status', width: 174, responsive: ['xl'], render: (_, app) => feedback(app) },
      { title: <span>{t("联网方式")}<HelpTip title={t("联网方式")}>{status?.localRouting ? <p>{t(status.localRouting.windows ? '选择联网方式，新连接自动应用。' : '先选择联网方式，再在应用中填写专用入口。')}</p> : <><p>{t("选择后自动应用，可连续操作。等待中的选项尚未生效，失败会恢复上一版。")}</p><p>{t("按 Clash 规则：沿用原有规则。直接联网：不经远端节点。跟随代理组：由顶部策略选择出口。")}</p></>}</HelpTip></span>, key: 'mode', width: 410, responsive: ['md'], render: (_, app) => selector(app) },
      { title: '', key: 'actions', width: 48, render: (_, app) => <Dropdown trigger={['click']} menu={{
        items: [
          { key: 'details', icon: <InfoCircleOutlined />, label: t("应用详情") },
          { key: 'favorite', icon: favorites.includes(applicationKey(app)) ? <StarFilled /> : <StarOutlined />, label: favorites.includes(applicationKey(app)) ? t("取消收藏") : t("加入收藏") },
          { key: 'retry', label: t("重新识别并应用"), disabled: disabled || app.mode === 'rule' || Boolean(pendingRoutes[app.id]) },
          { type: 'divider' },
          { key: 'delete', icon: <DeleteOutlined />, label: t("从列表移除"), danger: true, disabled: app.mode !== 'rule' || disabled || Boolean(pendingRoutes[app.id]) },
        ],
        onClick: ({ key }) => {
          if (key === 'details') details(app)
          else if (key === 'favorite') toggleFavorite(app)
          else if (key === 'retry') changeMode([app.id], app.mode, managedFor(app, status?.managed)?.target)
          else if (key === 'delete') remove(app)
        },
      }}><Tooltip title={t("更多操作")}><Button type="text" aria-label={t("{0} 更多操作", [app.name])} icon={<MoreOutlined rotate={90} />} /></Tooltip></Dropdown> },
    ]}
  />
}
