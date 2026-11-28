import { validateDomainExceptions } from '../../core/domainExceptions.ts'
import fs from 'node:fs/promises'
import path from 'node:path'
import { randomUUID } from 'node:crypto'
import { parseSettingsText, parseSettingsSnapshot } from '../../core/settingsTransfer.ts'
import { settingsDifferences } from '../../core/settingsDifferences.ts'
import { assertNoSystemHostRouting, managedApplications } from '../../core/managedRouting.ts'
import { strategyOwnership } from '../../core/proxyStrategy.ts'
import { processPathKey } from '../../shared/applicationIdentity.ts'
import { atomicWrite, digest, readOptional, withLock } from '../storage/localState.ts'
import { InventoryPreferencesStore, cleanInventoryPreferences } from './inventoryPreferences.ts'
import { LanguagePreferencesStore } from '../desktop/languagePreferences.ts'
import { SettingsBackupStore } from './settingsBackups.ts'
import type { RoutingService, RoutingState } from './routingService.ts'
import type { UpstreamPreference } from '../../shared/upstream.ts'
import type { DomainException } from '../../shared/domainExceptions.ts'
import type { Application } from '../../shared/application.ts'
import type { ManagedApplication } from '../../shared/integration.ts'
import type { SettingsApplication, SettingsBindingRequest, SettingsImportRequest, SettingsImportResult, SettingsPreview, SettingsSnapshot } from '../../shared/settings.ts'

export interface ImportedRoutingOptions { exceptions?: Map<string, DomainException[]>; ports?: Map<string, number>; upstream?: UpstreamPreference }
type TransferState = Omit<RoutingState, 'managed'> & { managed: (ManagedApplication & { port?: number })[]; localUpstream?: UpstreamPreference }
type TransferRouting = Pick<RoutingService, 'root' | 'statePath' | 'status'> & {
  state(): Promise<TransferState>
  applyAutomatically(request: Parameters<RoutingService['applyAutomatically']>[0], source: 'import', options: ImportedRoutingOptions): ReturnType<RoutingService['applyAutomatically']>
}

interface ImportSession { snapshot: SettingsSnapshot; fingerprint: string; expires: number; applications: Map<string, Application>; preview: SettingsPreview; candidates: Map<string, Application>; bindings: Map<string, string>; replacements: Map<string, ManagedApplication> }
export class SettingsTransferService {
  readonly inventory: InventoryPreferencesStore
  readonly language: LanguagePreferencesStore
  readonly backups: SettingsBackupStore
  readonly routing: TransferRouting
  readonly scan: () => Promise<Application[]>
  readonly available: (file: string) => Promise<boolean>
  private session?: ImportSession
  constructor(routing: SettingsTransferService['routing'], scan: () => Promise<Application[]>, available: (file: string) => Promise<boolean> = async file => fs.stat(file).then(stat => stat.isFile(), () => false)) {
    this.routing = routing; this.scan = scan; this.available = available
    this.inventory = new InventoryPreferencesStore(routing.root)
    this.language = new LanguagePreferencesStore(routing.root)
    this.backups = new SettingsBackupStore(routing.root)
  }
  private async fingerprint() {
    return digest(JSON.stringify(await Promise.all([this.routing.statePath, ...['inventory.json', 'preferences.json'].map(file => path.join(this.routing.root, file))].map(readOptional))))
  }
  async snapshot(): Promise<SettingsSnapshot> {
    const before = await this.fingerprint()
    const [state, inventory, language] = await Promise.all([this.routing.state(), this.inventory.read(), this.language.read()])
    if (state.pendingId) throw new Error('请等待分流操作或恢复检查完成。')
    const applications = new Map<string, SettingsApplication>(inventory.applications.filter(app => app.path).map(app => [processPathKey(app.path!), { name: app.name, path: app.path, category: app.category || '其他应用', mode: 'rule' as Application['mode'], favorite: inventory.favorites.includes(processPathKey(app.path!)) }]))
    for (const app of state.managed) {
      const primary = app.processPaths?.[0]
      if (!primary) continue // 旧进程名规则不能在其他电脑猜测为同名程序。
      const key = processPathKey(primary), previous = applications.get(key)
      applications.set(key, { name: previous?.name ?? app.name, path: primary, category: previous?.category ?? '其他应用', mode: app.mode, localPort: app.port, domainExceptions: validateDomainExceptions(app.domainExceptions ?? []), favorite: previous?.favorite ?? false })
    }
    if (before !== await this.fingerprint()) throw new Error('设置已变化，请重新预览。')
    return parseSettingsSnapshot({ app: 'AppRoute', kind: 'approute-settings', version: 1, createdAt: new Date().toISOString(), applications: [...applications.values()], language, localUpstream: state.localUpstream,
      proxyStrategy: state.proxyStrategy ?? (state.proxyGroup ? { mode: 'existing', group: state.proxyGroup } : undefined), missingTargetAction: state.missingTargetAction })
  }
  async previewText(text: unknown) { return this.preview(parseSettingsText(text)) }
  async previewMissingPaths() {
    const state = await this.routing.state()
    const missing = await Promise.all(state.managed.map(async app => app.processPaths?.[0] && !await this.available(app.processPaths[0]) ? app : undefined))
    return this.preview({ app: 'AppRoute', kind: 'approute-settings', version: 1, scope: 'routing', createdAt: new Date().toISOString(),
      applications: missing.filter((app): app is ManagedApplication => Boolean(app)).map(app => ({ name: app.name, path: app.processPaths![0], category: '已管理应用', mode: app.mode, domainExceptions: validateDomainExceptions(app.domainExceptions ?? []) })) })
  }
  async preview(snapshot: SettingsSnapshot, bindings = new Map<string, string>()): Promise<SettingsPreview> {
    snapshot = parseSettingsSnapshot(snapshot)
    const before = await this.fingerprint()
    const [state, inventory, scanned, currentLanguage] = await Promise.all([this.routing.state(), this.inventory.read(), this.scan(), this.language.read()])
    if (state.pendingId) throw new Error('请等待分流操作或恢复检查完成。')
    const local = new Map([...scanned, ...inventory.applications].filter(app => app.path).map(app => [processPathKey(app.path!), app]))
    const candidates = new Map<string, Application>()
    await Promise.all([...local.values()].map(async app => {
      if (!await this.available(app.path!)) return
      try {
        const candidate = { ...app, mode: 'direct' as const, processPaths: undefined }
        assertNoSystemHostRouting([candidate]); managedApplications([candidate], 'preview-target')
        candidates.set(digest(processPathKey(app.path!)), app)
      } catch { /* 共享宿主、无效路径不进入人工绑定候选。 */ }
    }))
    const applications = new Map<string, Application>(), replacements = new Map<string, ManagedApplication>()
    const rows = await Promise.all(snapshot.applications.map(async (item, i) => {
      const key = String(i), binding = bindings.get(key), found = binding ? local.get(binding) : item.path ? local.get(processPathKey(item.path)) : undefined
      const configured = found && state.managed.find(app => app.id === found.id || app.processPaths?.some(file => processPathKey(file) === processPathKey(found.path!)))
      const old = item.path ? state.managed.find(app => app.processPaths?.[0] && processPathKey(app.processPaths[0]) === processPathKey(item.path!)) : undefined
      const replacing = binding && old && found?.path && processPathKey(old.processPaths![0]) !== processPathKey(found.path) ? old : undefined
      let reason: string | undefined
      if (!found || !await this.available(found.path!)) reason = '本机未找到对应路径，请先扫描或添加应用。'
      else if (replacing?.temporary) reason = '请先结束临时分流，再重绑程序路径。'
      else if (replacing && await this.available(replacing.processPaths![0])) reason = '原程序路径仍可用，不能作为失效路径替换。'
      else if (replacing && configured && configured.id !== replacing.id) reason = '目标应用已有分流，请先核对，不能覆盖另一应用。'
      else {
        // 导入 ID 和辅助进程不可信；只用本机确认的主程序，应用时后台再次识别组件。
        const application = { ...found, id: configured?.id ?? found.id, name: snapshot.scope === 'routing' ? found.name : item.name, category: snapshot.scope === 'routing' ? found.category : item.category, mode: item.mode, source: 'manual' as const, processPaths: undefined, processWarnings: undefined }
        try { assertNoSystemHostRouting([application]); managedApplications([application], 'preview-target'); applications.set(key, application); if (replacing) replacements.set(key, replacing) }
        catch { reason = '该应用属于受保护或共享进程，不能导入分流设置。' }
      }
      const currentMode = (replacing ?? configured ?? old)?.mode ?? 'rule' as const
      return { ...item, key, currentMode, configured: Boolean(configured || old), available: !reason,
        ...(replacing ? { replacingPath: replacing.processPaths![0] } : {}),
        localPath: found?.path, manualBinding: Boolean(binding), canBind: Boolean(binding) || reason === '本机未找到对应路径，请先扫描或添加应用。',
        differences: found && !reason ? [...settingsDifferences({ name: found.name, category: found.category || '其他应用', mode: currentMode, localPort: (configured ?? old)?.port, domainExceptions: validateDomainExceptions((replacing ?? configured ?? old)?.domainExceptions ?? []), favorite: inventory.favorites.includes(processPathKey(found.path!)) }, item, snapshot.scope), ...(replacing ? [{ field: 'path' as const, before: replacing.processPaths![0], after: found.path! }] : [])] : [], ...(reason ? { reason } : {}) }
    }))
    if (before !== await this.fingerprint()) throw new Error('设置已变化，请重新预览。')
    const preview: SettingsPreview = { token: randomUUID(), createdAt: snapshot.createdAt, rows, language: snapshot.language, proxyStrategy: snapshot.proxyStrategy, currentGroup: state.proxyGroup, affectedProxyCount: state.managed.filter(app => app.mode === 'proxy' || app.domainExceptions?.some(item => item.mode === 'proxy')).length,
      localUpstream: state.localUpstream && snapshot.localUpstream, currentUpstream: state.localUpstream,
      currentLanguage, currentStrategy: state.proxyStrategy ?? (state.proxyGroup ? { mode: 'existing', group: state.proxyGroup } : undefined),
      candidates: [...candidates].map(([key, app]) => ({ key, name: app.name, path: app.path! })).sort((a, b) => a.name.localeCompare(b.name)) }
    this.session = { snapshot, fingerprint: before, expires: Date.now() + 10 * 60_000, applications, preview, candidates, bindings, replacements }
    return preview
  }
  async bind(request: SettingsBindingRequest): Promise<SettingsPreview> {
    return withLock(path.join(this.routing.root, 'settings-lock'), async () => {
      const session = this.session
      if (!request || !session || request.token !== session.preview.token || session.expires < Date.now()) throw new Error('导入预览已过期，请重新选择文件。')
      if (session.fingerprint !== await this.fingerprint()) throw new Error('设置已变化，请重新预览。')
      const row = session.preview.rows.find(item => item.key === request.key), candidate = session.candidates.get(request.candidate)
      if (!row?.canBind || !candidate?.path) throw new Error('请选择本机候选应用。')
      const identity = processPathKey(candidate.path)
      if ([...session.applications].some(([key, app]) => key !== row.key && processPathKey(app.path!) === identity)) throw new Error('该本机应用已对应其他导入项目。')
      if (!await this.available(candidate.path)) throw new Error('应用路径已失效，请重新预览。')
      // 绑定只重建内存预览；必须重新勾选并确认导入，不能直接写资料或分流。
      const preview = await this.preview(session.snapshot, new Map([...session.bindings, [row.key, identity]]))
      if (this.session?.fingerprint !== session.fingerprint) { this.session = undefined; throw new Error('设置已变化，请重新预览。') }
      return preview
    })
  }
  async import(request: SettingsImportRequest): Promise<SettingsImportResult> {
    return withLock(path.join(this.routing.root, 'settings-lock'), () => withLock(path.join(this.routing.root, 'inventory-lock'), async () => {
      const session = this.session
      if (!request || !session || request.token !== session.preview.token || session.expires < Date.now()) throw new Error('导入预览已过期，请重新选择文件。')
      if (!Array.isArray(request.keys) || request.keys.length > 100 || new Set(request.keys).size !== request.keys.length || request.keys.some(key => !session.applications.has(key)) ||
          [request.applyRouting, request.restoreStrategy, request.restoreLanguage].some(value => typeof value !== 'boolean') || (request.restoreStrategy && !request.applyRouting) ||
          (request.restoreUpstream !== undefined && typeof request.restoreUpstream !== 'boolean') || (request.restoreUpstream && (!request.applyRouting || !session.preview.localUpstream)) ||
          (!request.keys.length && !request.restoreLanguage && !request.restoreStrategy && !request.restoreUpstream)) throw new Error('请选择有效的导入项目，一次最多 100 个应用。')
      if (session.fingerprint !== await this.fingerprint()) throw new Error('设置已变化，请重新预览。')
      if (request.restoreStrategy && !session.snapshot.proxyStrategy) throw new Error('文件中没有可恢复的代理策略。')
      if (request.restoreLanguage && !session.snapshot.language) throw new Error('文件中没有可恢复的显示语言。')
      const state = await this.routing.state(), inventory = await this.inventory.read()
      if (state.pendingId) throw new Error('请等待分流操作或恢复检查完成。')
      const selected = request.keys.map(key => ({ ...session.applications.get(key)!, ...(request.applyRouting && session.replacements.has(key) ? { id: session.replacements.get(key)!.id } : {}) }))
      if (new Set(selected.map(app => processPathKey(app.path!))).size !== selected.length) throw new Error('该本机应用已对应其他导入项目。')
      for (const app of selected) if (!await this.available(app.path!)) throw new Error('应用路径已失效，请重新预览。')
      if (request.applyRouting) for (const key of request.keys) {
        const old = session.replacements.get(key)
        if (old && await this.available(old.processPaths![0])) throw new Error('原程序路径仍可用，不能作为失效路径替换。')
      }
      const candidate = new Map(inventory.applications.map(app => [app.path ? processPathKey(app.path) : app.id, app]))
      const favorites = new Set(inventory.favorites)
      for (const [index, key] of request.keys.entries()) {
        const app = selected[index], identity = processPathKey(app.path!)
        const replaced = request.applyRouting ? session.replacements.get(key) : undefined
        if (replaced) {
          const oldIdentity = processPathKey(replaced.processPaths![0])
          candidate.delete(oldIdentity)
          if (favorites.delete(oldIdentity)) favorites.add(identity)
        }
        candidate.set(identity, { ...app, mode: 'rule' })
        // 只恢复用户明确选中的条目，未选中应用的收藏保持原样。
        const favorite = session.snapshot.applications[Number(key)].favorite
        if (session.snapshot.scope !== 'routing') {
          if (favorite === true) favorites.add(identity); else if (favorite === false) favorites.delete(identity)
        }
      }
      const nextInventory = cleanInventoryPreferences({ version: 1, applications: [...candidate.values()], favorites: [...favorites] })
      const before = await this.snapshot()
      const backupId = await this.backups.create(before, 'before-import')
      let routingApplied = false
      const warnings: string[] = []
      if (request.applyRouting && (selected.length || request.restoreStrategy || request.restoreUpstream)) {
        const strategy = request.restoreStrategy ? session.snapshot.proxyStrategy : undefined
        const target = strategy ? strategy.mode === 'existing' ? strategy.group : strategyOwnership.name : state.proxyGroup
        const migrated = strategy ? state.managed.filter(app => (app.mode === 'proxy' || app.domainExceptions?.some(item => item.mode === 'proxy')) && !selected.some(item => item.id === app.id)).map(app => ({ ...app, path: app.processPaths?.[0], source: 'manual' as const, category: '已管理应用' })) : []
        if (selected.length + migrated.length > 100) throw new Error('同时应用的项目超过 100 个，请分批导入或单独恢复代理策略。')
        const result = await this.routing.applyAutomatically({ applications: [...selected, ...migrated], revision: state.revision, target,
          ...(strategy ? { proxyStrategy: strategy, proxyGroup: target, missingTargetAction: session.snapshot.missingTargetAction ?? state.missingTargetAction } : {}) }, 'import', {
          upstream: request.restoreUpstream ? session.preview.localUpstream : undefined,
          ports: new Map(request.keys.flatMap((key, i) => { const port = session.snapshot.applications[Number(key)].localPort; return port === undefined ? [] : [[selected[i].id, port]] })),
          exceptions: new Map(request.keys.flatMap((key, index) => { const rows = session.snapshot.applications[Number(key)].domainExceptions; return rows === undefined ? [] : [[selected[index].id, rows]] })) })
        if (result.outcome !== 'applied') throw new Error(result.message)
        routingApplied = true
      }
      // 多文件不能宣称跨网络原子提交；路由成功后资料保存失败必须显式报告，保留导入前备份。
      let imported = 0
      try { await atomicWrite(path.join(this.routing.root, 'inventory.json'), JSON.stringify(nextInventory)); imported = selected.length }
      catch { warnings.push('应用资料保存失败；已保留导入前备份，请重新预览后重试。') }
      if (request.restoreLanguage) {
        try { await this.language.write(session.snapshot.language, before.language) }
        catch { warnings.push('显示语言未能恢复，请在语言菜单重新选择。') }
      }
      this.session = undefined
      return { imported, routingApplied, backupId, warnings }
    }))
  }
}
