import { t, formatTime, initializeLanguage } from './i18n'
import { useEffect, useMemo, useRef, useState, type Key } from 'react'
import { Alert, App as AntApp, Button, Collapse, Drawer, Dropdown, Input, Menu, Select, Tabs, Tooltip } from 'antd'
import { AppstoreOutlined, BookOutlined, CloseOutlined, FileTextOutlined, InfoCircleOutlined, MenuFoldOutlined, MenuOutlined, MenuUnfoldOutlined, MoonOutlined, PlusOutlined, ScanOutlined, SearchOutlined, PictureOutlined, StarOutlined, SettingOutlined, SunOutlined } from '@ant-design/icons'
import { ApplicationTable } from './components/ApplicationTable'
import { deferredFeature } from './components/deferredFeature'
import { useApplicationInventory } from './hooks/useApplicationInventory'
import { integrationRequest, useRoutingIntegration } from './hooks/useRoutingIntegration'
import { applicationKey, applicationView, filterApplications, isSystemTool, type ApplicationView } from '../core/applicationViews'
import { inventoryWithRouting } from '../core/applicationInventory'
import { recommendRoutingForApplication } from '../core/routingRecommendations'
import { localModeLabels } from './localEndpoint'
import { Brand } from './components/Brand'
import { ApplicationIconsProvider } from './hooks/useApplicationIcons'
import { HelpTip } from './components/HelpTip'
import { LanguageSwitcher } from './components/LanguageSwitcher'
import { ConnectionStatus } from './components/ConnectionStatus'
import { AboutApp } from './components/AboutApp'
import { useReleaseUpdates } from './hooks/useReleaseUpdates'
import { useNetworkDiagnostics } from './hooks/useNetworkDiagnostics'
import { useTheme } from './theme'
import { routeLabels, type Application, type Page, type RouteMode } from './types'

const LocalRoutingPanel = deferredFeature(() => import('./components/LocalRoutingPanel').then(module => ({ default: module.LocalRoutingPanel })))
const RoutingPanel = deferredFeature(() => import('./components/RoutingPanel').then(module => ({ default: module.RoutingPanel })))
const SettingsPage = deferredFeature(() => import('./components/SettingsPage').then(module => ({ default: module.SettingsPage })))
const IconManagement = deferredFeature(() => import('./components/IconManagement').then(module => ({ default: module.IconManagement })))
const DraftPage = deferredFeature(() => import('./components/SecondaryPages').then(module => ({ default: module.DraftPage })))
const HelpPage = deferredFeature(() => import('./components/SecondaryPages').then(module => ({ default: module.HelpPage })))
const ApplicationEditor = deferredFeature(() => import('./components/ApplicationEditor').then(module => ({ default: module.ApplicationEditor })))
const ApplicationDetails = deferredFeature(() => import('./components/ApplicationDetails').then(module => ({ default: module.ApplicationDetails })))

export default function App() {
  const inventory = useApplicationInventory()
  const routing = useRoutingIntegration()
  const diagnostics = useNetworkDiagnostics(routing.status, routing.error, routing.refresh)
  const { resolved: themeMode, toggle: toggleTheme } = useTheme()
  const applications = useMemo(() => inventoryWithRouting(inventory.applications, routing.status), [inventory.applications, routing.status])
  const local = routing.status?.localRouting
  const modeLabels = local ? localModeLabels : routeLabels
  const target = local ? 'upstream' : routing.status?.proxyGroup
  const [settingsBusy, setSettingsBusy] = useState(false)
  const updates = useReleaseUpdates()
  const applying = routing.busyIds.length > 0 || routing.groupBusy || settingsBusy || updates.installing
  const { message, modal } = AntApp.useApp()
  useEffect(() => {
    if (routing.notice) void message.open({ key: 'routing-result', type: routing.notice.type, content: t(routing.notice.text), duration: routing.notice.type === 'error' ? 8 : 3 })
  }, [routing.notice, message])
  const [page, setPage] = useState<Page>('apps')
  const [search, setSearch] = useState('')
  const [category, setCategory] = useState('all')
  const [filter, setFilter] = useState('all')
  const [view, setView] = useState<ApplicationView>('configured')
  const choseInitialView = useRef(false)
  useEffect(() => {
    if (!local || choseInitialView.current) return
    choseInitialView.current = true
    if (!local.entries.length) setView('all')
  }, [local])
  const [selected, setSelected] = useState<Key[]>([])
  const [editing, setEditing] = useState<Application>()
  const [editorOpen, setEditorOpen] = useState(false)
  const [editorVisited, setEditorVisited] = useState(false), [detailsVisited, setDetailsVisited] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false)
  const [recDismissed, setRecDismissed] = useState(false)
  const [detailId, setDetailId] = useState<string>()
  const [inspectionOpen, setInspectionOpen] = useState(false)
  const [inspectionTab, setInspectionTab] = useState('overview')
  const [favoritesOnly, setFavoritesOnly] = useState(false)
  const detailApplication = applications.find(app => app.id === detailId)
  useEffect(() => { if (editorOpen) setEditorVisited(true) }, [editorOpen])
  useEffect(() => { if (detailId) setDetailsVisited(true) }, [detailId])
  const searching = Boolean(search.trim())

  const views = useMemo(() => ({ configured: applicationView(applications, 'configured', inventory.favorites, inventory.running),
    running: applicationView(applications, 'running', inventory.favorites, inventory.running),
    recent: applicationView(applications, 'recent', inventory.favorites, inventory.running),
    all: applicationView(applications, 'all', inventory.favorites, inventory.running) }), [applications, inventory.favorites, inventory.running])
  const visible = useMemo(() => filterApplications(applications, { view, favorites: inventory.favorites, running: inventory.running, query: search, mode: filter, category, favoritesOnly }), [applications, view, inventory.favorites, inventory.running, filter, category, search, favoritesOnly])
  const folded = searching || view === 'recent' ? [] : visible.filter(app => isSystemTool(app) && !inventory.favorites.includes(applicationKey(app)) && app.mode === 'rule')
  const primary = visible.filter(app => !folded.includes(app))
  const hasFilters = filter !== 'all' || category !== 'all' || favoritesOnly
  const recommendedApps = useMemo(() => applications.map(app => ({ app, rec: recommendRoutingForApplication(app) })).filter((entry): entry is { app: Application; rec: NonNullable<ReturnType<typeof recommendRoutingForApplication>> } => Boolean(entry.rec)), [applications])

  function clearFilters() { setCategory('all'); setFilter('all'); setFavoritesOnly(false); setSelected([]) }
  function showView(next: ApplicationView) { setView(next); setSearch(''); clearFilters() }
  function showAll() { showView('all') }
  useEffect(() => window.appRoute?.onNavigate?.(destination => {
    if (settingsBusy || routing.groupBusy || routing.busyIds.length) return
    setDetailId(undefined); setEditorOpen(false); setPage('apps'); setMenuOpen(false)
    if (destination === 'connection') { setInspectionTab('recovery'); setInspectionOpen(true) }
    else { setInspectionOpen(false); showView(destination) }
  }), [settingsBusy, routing.groupBusy, routing.busyIds.length])
  function helpAction(action: 'find' | 'diagnose' | 'recovery' | 'backup') {
    if (action === 'backup') { setPage('settings'); return }
    setPage('apps'); showAll()
    if (action === 'recovery') { setInspectionTab('recovery'); setInspectionOpen(true) }
    else if (action === 'diagnose') void message.info(t('点击应用名称，再选择“检查这个应用”。'))
  }

  function changeMode(ids: string[], mode: RouteMode, customTarget?: string) {
    const chosen = applications.filter(app => ids.includes(app.id))
    const resolvedTarget = customTarget ?? target
    if (settingsBusy || routing.groupBusy || routing.status?.untrackedRuleCount) return
    if (local?.windows?.state === 'missing' && mode !== 'rule') {
      modal.confirm({ title: t('启用 Windows 按应用分流'), content: t('Windows 将请求一次管理员确认。启用后，直接在 AppRoute 选择每个应用的联网方式。'), okText: t('启用并应用'), cancelText: t('取消'),
        onOk: async () => {
          try { await integrationRequest('windows-enable', {}); await routing.refresh(); routing.apply(chosen, mode); setSelected([]) }
          catch (error) { void message.error(t(error instanceof Error ? error.message : '操作失败')) }
        } })
      return
    }
    if (local && mode === 'rule' && chosen.some(app => app.mode !== 'rule' && !local.entries.find(entry => entry.id === app.id)?.processRoute)) {
      modal.confirm({ title: t('停用入口'), content: t('请先在已接入的应用中恢复原代理设置，然后关闭本地入口。'), onOk: () => { routing.apply(chosen, mode); setSelected([]) } }); return
    }
    if (!local && mode === 'proxy' && !routing.status?.groupChoices?.some(group => group.name === resolvedTarget)) { void message.info(t("请先在上方绑定 Clash Party 代理组，所有代理应用会共用它。")); return }
    routing.apply(chosen, mode, resolvedTarget); setSelected([])
  }

  function applyRecommendedRouting() {
    if (!recommendedApps.length) return
    const directApps = recommendedApps.filter(item => item.rec.mode === 'direct').map(item => item.app)
    const proxyApps = recommendedApps.filter(item => item.rec.mode === 'proxy').map(item => item.app)
    if (!local && proxyApps.length && !routing.status?.groupChoices?.some(group => group.name === target)) {
      void message.info(t("请先在上方绑定 Clash Party 代理组，所有代理应用会共用它。"))
      return
    }
    modal.confirm({
      title: t("采纳 {0} 项智能分流建议？", [recommendedApps.length]),
      content: t(local?.windows ? '为选中的应用启用按进程分流。' : local ? '为建议中的应用创建专用入口。每个应用还需在自己的代理设置里接入，已选择的应用继续使用原设置。' : '将通过常规安全事务逐项应用，失败自动回退。不修改未在建议列表中的应用。'),
      okText: t("确认采纳"),
      cancelText: t("取消"),
      onOk: async () => {
        if (local?.windows?.state === 'missing') {
          try { await integrationRequest('windows-enable', {}); await routing.refresh() }
          catch (error) { void message.error(t(error instanceof Error ? error.message : '操作失败')); return }
        }
        if (directApps.length) routing.apply(directApps, 'direct', target)
        if (proxyApps.length) routing.apply(proxyApps, 'proxy', target)
        setRecDismissed(true)
      },
    })
  }

  function exportDraft() {
    const data = { version: 1, kind: 'application-routing-snapshot', app: 'AppRoute', verified: false, proxyProvider: local ? 'local-http' : routing.status?.activeClient?.name ?? 'Clash Party',
      exportedAt: new Date().toISOString(), applications: applications.map(({ icon: _icon, ...app }) => app) }
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }))
    const anchor = document.createElement('a'); anchor.href = url; anchor.download = t("AppRoute-设置记录.json"); anchor.click()
    window.setTimeout(() => URL.revokeObjectURL(url), 1000)
    void message.success(t("已导出当前设置记录；连接验证状态请以页面为准"))
  }
  function removeApplication(app: Application) {
    modal.confirm({ title: t("从列表移除「{0}」？", [app.name]), content: t("只从当前列表移除；重新扫描后本机应用会再次出现。不会卸载软件。"), okText: t("移除"), cancelText: t("保留"), okButtonProps: { danger: true }, onOk: () => {
      inventory.removeApplication(app.id); setSelected((keys) => keys.filter((key) => key !== app.id))
    } })
  }
  const navigation = <Menu selectedKeys={[page]} mode="inline" disabled={settingsBusy} onClick={({ key }) => { if (!settingsBusy) { setPage(key as Page); setMenuOpen(false) } }} items={[
    { key: 'apps', icon: <AppstoreOutlined />, label: t("应用管理") },
    { key: 'drafts', icon: <FileTextOutlined />, label: t("分流规则") },
    { key: 'icons', icon: <PictureOutlined />, label: t("图标管理") },
    { key: 'settings', icon: <SettingOutlined />, label: t('设置与备份') },
    { key: 'help', icon: <BookOutlined />, label: t("使用帮助") },
  ]} />

  return <ApplicationIconsProvider applications={inventory.applications} onResolved={inventory.syncIcons}><div className={`app-shell${window.appRoute ? ' desktop-shell' : ''}`}>
    <aside className={`sidebar${sidebarCollapsed ? ' sidebar-collapsed' : ''}`}>
      <div className="sidebar-top">
        <Brand compact={sidebarCollapsed} />
        <Tooltip title={t(sidebarCollapsed ? '展开侧边栏' : '折叠侧边栏')}>
          <button className="sidebar-collapse-btn" aria-label={t(sidebarCollapsed ? '展开侧边栏' : '折叠侧边栏')} onClick={() => setSidebarCollapsed(value => !value)}>
            {sidebarCollapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
          </button>
        </Tooltip>
      </div>
      {navigation}
      <div className="sidebar-bottom">
        <ConnectionStatus status={routing.status} error={routing.error} busy={applying} diagnostics={diagnostics} onDetails={tab => { if (settingsBusy) return; setPage('apps'); setInspectionTab(tab ?? 'overview'); setInspectionOpen(true) }} />
        <AboutApp />
      </div>
    </aside>
    <div className={`workspace${sidebarCollapsed ? ' workspace-expanded' : ''}${page === 'apps' ? ' workspace-apps' : ''}`}>
      <header className="topbar">
        <div className="topbar-left">
          <Button type="text" className="mobile-menu-button" icon={<MenuOutlined />} aria-label={t("打开导航")} onClick={() => setMenuOpen(true)} />
        </div>
        <div className="topbar-right">
          <Tooltip title={t(themeMode === 'dark' ? '切换浅色模式' : '切换深色模式')}>
            <button type="button" className="theme-toggle-btn" aria-label={t(themeMode === 'dark' ? '切换浅色模式' : '切换深色模式')} onClick={toggleTheme}>
              {themeMode === 'dark' ? <SunOutlined /> : <MoonOutlined />}
            </button>
          </Tooltip>
          <LanguageSwitcher />
        </div>
      </header>
      <main className="main-content">
        {page === 'apps' ? <section aria-label={t("应用管理")}>
          <div className="page-heading"><div><h1>{t("应用管理")}</h1><p>{t("为常用应用选择联网方式。")}</p></div><div className="heading-actions"><Button icon={<PlusOutlined />} onClick={() => { setEditing(undefined); setEditorOpen(true) }}>{t("添加应用")}</Button><Button type="primary" icon={<ScanOutlined />} loading={inventory.loading} disabled={applying} onClick={() => void inventory.scan(true)}>{t("扫描应用")}</Button></div></div>
          {local && routing.status ? <LocalRoutingPanel applicationCount={applications.length} diagnostics={diagnostics} tab={inspectionTab} setTab={setInspectionTab} status={routing.status} open={inspectionOpen} onOpen={setInspectionOpen} refresh={routing.refresh} busy={applying} /> : routing.status ? <RoutingPanel status={routing.status} error={routing.error} refresh={routing.refresh} busy={applying} setProxyStrategy={routing.setProxyStrategy} inspectionOpen={inspectionOpen} setInspectionOpen={setInspectionOpen} tab={inspectionTab} setTab={setInspectionTab} diagnostics={diagnostics} applications={applications} onOpenSettings={() => setPage('settings')} /> : <section className="routing-panel" aria-live="polite">
            {routing.error ? <Alert type="warning" showIcon title={t('本地分流服务不可用。')} action={<Button size="small" onClick={() => void routing.refresh()}>{t('重试')}</Button>} /> : <span className="secondary-copy">{t('正在连接…')}</span>}
          </section>}
          {inventory.error && <Alert type="warning" showIcon title={t(inventory.error)} action={<Button onClick={() => void inventory.scan(true)}>{t("重试扫描")}</Button>} />}
          {inventory.newCount > 0 && <Alert className="inventory-update" type="success" showIcon title={t("发现 {0} 个新应用，已加入全部应用，联网方式沿用原有规则。", [inventory.newCount])} action={<Button size="small" onClick={() => showView('recent')}>{t('查看新应用')}</Button>} />}
          {routing.status && !recDismissed && recommendedApps.length > 0 && (
            <div className="smart-rec-banner">
              <div className="smart-rec-copy">
                <span className="status-chip accent">{t("智能分流建议")}</span>
                <span>{t("发现 {0} 个未设置应用有常见分流建议（仅提示，不自动修改网络）", [recommendedApps.length])}</span>
              </div>
              <div className="smart-rec-actions">
                <Button size="small" type="primary" disabled={!routing.status?.connected || applying} onClick={applyRecommendedRouting}>{t("一键采纳建议")}</Button>
                <Button size="small" type="text" onClick={() => setRecDismissed(true)}>{t("忽略")}</Button>
              </div>
            </div>
          )}
          <div className="list-card">
            <div className="list-toolbar"><Tabs activeKey={searching ? 'search' : view} onChange={key => { if (key === 'search') return; setSearch(''); setView(key as ApplicationView); setSelected([]); void inventory.refreshRunning() }} items={[
              { key: 'configured', label: <span>{t("已设置")}<b>{views.configured.length}</b></span> },
              { key: 'running', label: <span>{t("正在运行")}<b>{views.running.length}</b></span> },
              { key: 'all', label: <span>{t("全部应用")}<b>{views.all.length}</b></span> },
              { key: 'recent', label: <span>{t('最近发现')}<b>{views.recent.length}</b></span> },
              ...(searching ? [{ key: 'search', label: <span>{t("搜索结果")}<b>{visible.length}</b></span> }] : []),
            ]} /><div className="list-search"><Input prefix={<SearchOutlined />} aria-label={t("搜索全部应用")} placeholder={t("搜索全部应用")} value={search} onChange={event => { setSearch(event.target.value); setSelected([]) }} allowClear /></div></div>
            <div className="view-filters"><span>{searching ? t("全部应用中找到 {0} 项", [visible.length]) : view === 'recent' ? t('近 7 天新发现的应用') : view === 'configured' ? t("仅显示已设置专属分流的应用") : view === 'running' ? t("当前运行的应用") : t("本机 {0} 个应用", [applications.length])}<HelpTip title={searching ? t("搜索范围") : t("应用列表")}><p>{searching ? t("按名称、主进程、辅助进程和路径搜索全部应用，不受当前标签或系统工具折叠限制。下方筛选条件仍生效。") : view === 'recent' ? t('首次扫描的已有应用不计入。后续新发现的应用保留 7 天记录，不自动设置分流。') : t(local ? '已设置显示已创建本地入口的应用。' : '选择直接联网或跟随代理组的应用显示在“已设置”中。收藏仅用于单独筛选，不改变联网方式。')}</p><p>{t("可在“更多”或应用详情中收藏，不改变联网方式。新安装的软件自动加入“全部应用”，也可手动扫描。")}</p></HelpTip></span><div>
              <Button icon={<StarOutlined />} type={favoritesOnly ? 'primary' : 'default'} aria-pressed={favoritesOnly} onClick={() => { setFavoritesOnly(value => !value); if (!favoritesOnly) setView('all'); setSelected([]) }}>{t("只看收藏")}</Button>
              <Select aria-label={t("联网方式筛选")} value={filter} onChange={value => { setFilter(value); setSelected([]) }} options={[{ value: 'all', label: t("全部联网方式") }, ...(['rule', 'direct', 'proxy'] as RouteMode[]).map(value => ({ value, label: t(modeLabels[value]) }))]} />
              <Select aria-label={t("应用分类筛选")} value={category} onChange={value => { setCategory(value); setSelected([]) }} options={[{ value: 'all', label: t("所有分类") }, ...[...new Set(applications.map(app => app.category))].map(value => ({ value, label: t(value) }))]} />
              {hasFilters && <Button type="text" onClick={clearFilters}>{t('清除筛选')}</Button>}
            </div></div>
            {view === 'running' && inventory.runningError && <Alert type="warning" title={t(inventory.runningError)} action={<Button onClick={() => void inventory.refreshRunning()}>{t("重试")}</Button>} />}
            {(primary.length > 0 || folded.length === 0) && <ApplicationTable groupBusy={routing.groupBusy} status={routing.status} busyIds={routing.busyIds} pendingRoutes={routing.pendingRoutes} failures={routing.failures} loading={!inventory.ready || (inventory.loading && !inventory.applications.length)} applications={primary} favorites={inventory.favorites} toggleFavorite={inventory.toggleFavorite} selected={selected} setSelected={setSelected} changeMode={changeMode} details={app => setDetailId(app.id)} remove={removeApplication} clearFilters={showAll} emptyDescription={searching ? t("没有匹配的应用，请尝试名称、进程或清除筛选") : view === 'configured' ? t("从全部应用选择联网方式，设置成功后会出现在这里") : t("没有找到匹配的应用")} />}
            {folded.length > 0 && <Collapse className="system-tools" items={[{ key: 'tools', label: t("系统工具与维护程序 · {0} 个", [folded.length]), children: <ApplicationTable groupBusy={routing.groupBusy} status={routing.status} busyIds={routing.busyIds} pendingRoutes={routing.pendingRoutes} failures={routing.failures} loading={false} applications={folded} favorites={inventory.favorites} toggleFavorite={inventory.toggleFavorite} selected={selected} setSelected={setSelected} changeMode={changeMode} details={app => setDetailId(app.id)} remove={removeApplication} clearFilters={showAll} /> }]} />}
            <div className="table-footer"><span>{t("当前视图 {0} 个 · 本机共 {1} 个", [visible.length, applications.length])}{inventory.loading ? t(" · 正在检查新应用…") : inventory.scannedAt ? t(" · 最近检查 {0}", [formatTime(inventory.scannedAt, { hour: '2-digit', minute: '2-digit' })]) : ''}</span><Button type="link" size="small" icon={<InfoCircleOutlined />} onClick={() => setPage('help')}>{t("联网方式说明")}</Button></div>
          </div>
          {selected.length > 0 && <div className="bulk-toolbar" role="region" aria-label={t("批量操作")}><span>{t("已选择 {0} 个应用", [selected.length])}</span><Button size="small" icon={<StarOutlined />} onClick={() => { inventory.addFavorites(applications.filter(app => selected.includes(app.id))); setSelected([]); void message.success(t("已加入收藏")) }}>{t("加入收藏")}</Button><Dropdown trigger={['click']} menu={{ items: (Object.keys(routeLabels) as RouteMode[]).map((mode) => ({ key: mode, label: t(modeLabels[mode]) })), onClick: ({ key }) => { changeMode(selected.map(String), key as RouteMode) } }}><Button size="small" disabled={routing.groupBusy || Boolean(routing.status?.untrackedRuleCount) || !routing.status?.connected || (Boolean(routing.status?.pending) && !applying)}>{t("批量应用连接方式")}</Button></Dropdown><Button type="text" size="small" icon={<CloseOutlined />} onClick={() => setSelected([])}>{t("取消选择")}</Button></div>}

        </section> : page === 'drafts' ? <DraftPage applications={applications} status={routing.status} onExport={exportDraft} onDetails={app => setDetailId(app.id)} busy={applying} setBusy={setSettingsBusy} onChanged={routing.refresh} /> : page === 'icons' ? <IconManagement /> : page === 'settings' ? <SettingsPage status={routing.status} onRefreshStatus={routing.refresh} busy={applying} setBusy={setSettingsBusy} onImported={async () => { await inventory.reload(); await routing.refresh(); await initializeLanguage() }} /> : <HelpPage windows={Boolean(local?.windows)} local={Boolean(local)} onAction={helpAction} />}
      </main>
      {inventory.saveError && <footer className="workspace-footer"><span>{t("列表缓存未能保存，下次将重新扫描。")}</span></footer>}
    </div>
    {(editorOpen || editorVisited) && <ApplicationEditor open={editorOpen} application={editing} applications={applications} onClose={() => setEditorOpen(false)} onSave={(app) => { inventory.saveApplication(app); if (!editing) inventory.addFavorites([app]); void message.success(t("应用资料已保存，请在列表中选择联网方式")) }} />}
    {(detailApplication || detailsVisited) && <ApplicationDetails busy={applying} setBusy={setSettingsBusy} application={detailApplication} status={routing.status} favorite={Boolean(detailApplication && inventory.favorites.includes(applicationKey(detailApplication)))} pending={detailId ? routing.pendingRoutes[detailId] : undefined} failure={detailId ? routing.failures[detailId] : undefined} close={() => setDetailId(undefined)} edit={app => { setDetailId(undefined); setEditing(app); setEditorOpen(true) }} toggleFavorite={inventory.toggleFavorite} check={async () => { const [status, running] = await Promise.all([routing.refresh(), inventory.refreshRunning()]); return { status, running } }} />}
    <Drawer title={<Brand />} className="navigation-drawer" placement="left" open={menuOpen} onClose={() => setMenuOpen(false)} size={280}>{navigation}<div className="sidebar-bottom"><ConnectionStatus status={routing.status} error={routing.error} busy={applying} diagnostics={diagnostics} onDetails={tab => { if (settingsBusy) return; setMenuOpen(false); setPage('apps'); setInspectionTab(tab ?? 'overview'); setInspectionOpen(true) }} /><AboutApp /></div></Drawer>
  </div></ApplicationIconsProvider>
}
