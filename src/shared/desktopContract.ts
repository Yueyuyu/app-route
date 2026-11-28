import type { Application, ApplicationScanResult } from './application.ts'
import type { ApplicationIconState } from './applicationIcon.ts'
import type { InventoryPreferences, RunningApplicationProcess } from './desktop.ts'
import type { ApplyRequest, AutomaticApplyResult, DiagnosticCheck, IntegrationStatus } from './integration.ts'
import type { DomainExceptionRequest } from './domainExceptions.ts'
import type { ProxyStrategy } from './proxyStrategy.ts'
import type { RoutingHistory } from './routingHistory.ts'
import type { TemporaryRoutingRequest } from './temporaryRouting.ts'
import type { ScenarioDraft, ScenarioList, ScenarioSave, ScenarioSummary } from './scenarios.ts'
import type { SettingsBackup, SettingsBindingRequest, SettingsImportRequest, SettingsImportResult, SettingsPreview, SettingsSnapshot } from './settings.ts'
import type { MihomoEndpointInspection } from './mihomoInspection.ts'
import type { UpdateChannel, UpdateCheck, UpdateDownload, UpgradeVerification } from './updates.ts'
import type { projectLinks } from './appInfo.ts'
import { isLanguagePreference, type LanguagePreference, type LanguageSettings } from './i18n/language.ts'
import { validUpstreamPreference, type UpstreamPreference } from './upstream.ts'

type Fields = Record<string, unknown>
type Empty = Record<string, never>
type Revision = { revision: string }
type Saved = { saved: boolean }
type SelectedFile = { id: string; fingerprint: string }
type ReleaseSelection = { channel: UpdateChannel; version: string }
type Restore = { restored: boolean; message: string }
interface RequestSpec<Input, Result> {
  accepts: (value: Fields) => boolean
  input?: Input
  result?: Result
}
const operation = <Input, Result>(accepts: (body: Fields) => boolean): RequestSpec<Input, Result> => ({ accepts })
const empty = <Result>() => operation<Empty | undefined, Result>(body => Object.keys(body).length === 0)
const record = (value: unknown): value is Fields => value !== null && typeof value === 'object' && !Array.isArray(value)
const text = (value: unknown) => typeof value === 'string' && value.length > 0
const strings = (value: unknown) => Array.isArray(value) && value.every(item => typeof item === 'string')
const revision = (body: Fields) => text(body.revision)
const selectedFile = (body: Fields) => text(body.id) && text(body.fingerprint)
const channel = (value: unknown) => value === 'stable' || value === 'preview'
const release = (body: Fields) => channel(body.channel) && text(body.version)
const routeMode = (value: unknown) => value === 'rule' || value === 'direct' || value === 'proxy'
const application = (value: unknown) => record(value) && text(value.id) && text(value.name) && routeMode(value.mode) && strings(value.processes)
  && typeof value.category === 'string' && ['scan', 'manual', 'example'].includes(String(value.source))
const apply = (body: Fields) => revision(body) && Array.isArray(body.applications) && body.applications.length > 0 && body.applications.length <= 100 && body.applications.every(application)
const strategy = (value: unknown) => record(value) && (value.mode === 'existing' ? text(value.group) : (value.mode === 'fallback' || value.mode === 'url-test') && strings(value.nodes))

/** IPC 两端共享操作名、入参检查与结果类型。路径所有权、修订冲突和写入许可仍由业务服务复核。 */
export const desktopContracts = {
  'integration.status': empty<IntegrationStatus>(),
  'integration.reconcile': empty<IntegrationStatus>(),
  'integration.diagnose': empty<DiagnosticCheck[]>(),
  'integration.recover': empty<Restore>(),
  'integration.windows-enable': empty<IntegrationStatus>(),
  'integration.upstream': operation<Revision & Partial<UpstreamPreference>, IntegrationStatus>(b => revision(b) && validUpstreamPreference({ mode: b.mode ?? 'manual', port: b.port })),
  'integration.apply-automatic': operation<ApplyRequest, AutomaticApplyResult>(apply),
  'integration.domain-exceptions': operation<DomainExceptionRequest, AutomaticApplyResult>(b => revision(b) && text(b.applicationId) && Array.isArray(b.exceptions) && b.exceptions.every(item => record(item) && (item.kind === 'exact' || item.kind === 'suffix') && text(item.domain) && (item.mode === 'proxy' || item.mode === 'direct'))),
  'integration.history': empty<RoutingHistory>(),
  'integration.diagnostics-export': empty<Saved>(),
  // 历史适配器操作只用于隔离的兼容性界面。本地分流服务始终拒绝这些写入。
  'integration.undo': operation<Revision & { id: string }, AutomaticApplyResult>(b => revision(b) && text(b.id)),
  'integration.temporary': operation<TemporaryRoutingRequest, AutomaticApplyResult>(b => revision(b) && application(b.application) && Number.isInteger(b.minutes)),
  'integration.temporary-end': operation<Revision & { applicationId: string; id: string }, AutomaticApplyResult>(b => revision(b) && text(b.applicationId) && text(b.id)),
  'integration.repair-preview': empty<{ fingerprint: string; applications: { name: string; mode: string; processCount: number }[] }>(),
  'integration.repair-records': operation<{ fingerprint: string }, IntegrationStatus>(b => text(b.fingerprint)),
  'integration.sync-saved': operation<Revision, AutomaticApplyResult>(revision),
  'integration.proxy-group': operation<Revision & { target: string }, AutomaticApplyResult>(b => revision(b) && text(b.target)),
  'integration.proxy-strategy': operation<Revision & { strategy: ProxyStrategy; missingTargetAction?: 'block' | 'original' }, AutomaticApplyResult>(b => revision(b) && strategy(b.strategy)),
  'integration.apply': operation<ApplyRequest, IntegrationStatus>(apply),
  'integration.confirm': operation<{ id: string }, IntegrationStatus>(b => text(b.id)),
  'integration.rollback': operation<{ id: string }, Restore>(b => text(b.id)),
  'applications.scan': operation<{ force?: boolean } | undefined, ApplicationScanResult>(b => b.force === undefined || typeof b.force === 'boolean'),
  'applications.running': empty<RunningApplicationProcess[]>(),
  'application.choose': empty<{ path: string; name: string; processes: string[] } | null>(),
  'inventory.read': empty<InventoryPreferences>(),
  'inventory.write': operation<InventoryPreferences, Saved & { revision: string }>(b => b.version === 1 && Array.isArray(b.applications) && b.applications.every(application) && strings(b.favorites)),
  'settings.pick-import': empty<SettingsPreview | null>(),
  'settings.export': empty<Saved>(),
  'settings.snapshot': empty<SettingsSnapshot>(),
  'settings.preview': operation<{ text: string }, SettingsPreview>(b => text(b.text)),
  'settings.path-preview': empty<SettingsPreview>(),
  'settings.bind': operation<SettingsBindingRequest, SettingsPreview>(b => text(b.token) && text(b.key) && text(b.candidate)),
  'settings.import': operation<SettingsImportRequest, SettingsImportResult>(b => text(b.token) && strings(b.keys) && [b.applyRouting,b.restoreLanguage,b.restoreStrategy].every(x => typeof x === 'boolean') && (b.restoreUpstream === undefined || typeof b.restoreUpstream === 'boolean')),
  'settings.scenarios': empty<ScenarioList>(),
  'settings.scenario-prepare': empty<ScenarioDraft>(),
  'settings.scenario-save': operation<ScenarioSave, ScenarioSummary>(b => text(b.token) && text(b.name) && Array.isArray(b.choices) && b.choices.every(c => record(c) && text(c.key) && routeMode(c.mode))),
  'settings.scenario-preview': operation<SelectedFile, SettingsPreview>(selectedFile),
  'settings.scenario-delete': operation<SelectedFile, { deleted: boolean }>(selectedFile),
  'settings.backups': empty<SettingsBackup[]>(),
  'settings.backup-create': empty<{ id: string }>(),
  'settings.backup-preview': operation<SelectedFile, SettingsPreview>(selectedFile),
  'settings.backup-delete': operation<SelectedFile, { deleted: boolean }>(selectedFile),
  'settings.backup-export': operation<SelectedFile, Saved>(selectedFile),
  'icons.state': empty<ApplicationIconState>(),
  'icons.scan': empty<ApplicationIconState>(),
  'icons.register': operation<{ applications: Pick<Application, 'id' | 'name' | 'processes'>[] }, ApplicationIconState>(b => Array.isArray(b.applications) && b.applications.every(a => record(a) && text(a.id) && text(a.name) && strings(a.processes))),
  'icons.replace': operation<{ key: string; data: string }, ApplicationIconState>(b => text(b.key) && text(b.data)),
  'icons.reset': operation<{ key: string }, ApplicationIconState>(b => text(b.key)),
  'icons.image': operation<{ directory: string; hash: string }, string>(b => text(b.directory) && text(b.hash)),
  'backend.pick-mihomo': empty<MihomoEndpointInspection | null>(),
  'language.read': empty<LanguageSettings>(),
  'language.write': operation<{ language: LanguagePreference }, LanguageSettings>(b => isLanguagePreference(b.language)),
  'app.open-link': operation<{ target: keyof typeof projectLinks }, { opened: boolean }>(b => ['homepage','feedback','documentation','releases'].includes(String(b.target))),
  'app.copy-version': empty<{ copied: boolean }>(),
  'updates.check': operation<{ channel: UpdateChannel }, UpdateCheck>(b => channel(b.channel)),
  'updates.prepare': operation<{ fromVersion: string; targetVersion: string; installing?: boolean }, { backupId: string }>(b => text(b.fromVersion) && text(b.targetVersion) && (b.installing === undefined || typeof b.installing === 'boolean')),
  'updates.status': operation<{ currentVersion: string } | undefined, UpgradeVerification>(b => !Object.keys(b).length || text(b.currentVersion)),
  'updates.download': operation<ReleaseSelection, UpdateDownload>(release),
  'updates.download-state': empty<UpdateDownload>(),
  'updates.cancel': empty<UpdateDownload>(),
  'updates.install': operation<ReleaseSelection, { started: boolean; manual: boolean }>(release),
  'updates.reveal': empty<{ opened: boolean }>(),
} as const

export type DesktopAction = keyof typeof desktopContracts
export type DesktopInput<K extends DesktopAction> = (typeof desktopContracts)[K] extends RequestSpec<infer I, unknown> ? I : never
type Results = { [K in DesktopAction]: (typeof desktopContracts)[K] extends RequestSpec<unknown, infer O> ? O : never }
export type DesktopResult<K extends DesktopAction> = Results[K]
export type DesktopArgs<K extends DesktopAction> = undefined extends DesktopInput<K> ? [body?: DesktopInput<K>] : [body: DesktopInput<K>]
export type DesktopMessage = { [K in DesktopAction]: { action: K; body: Exclude<DesktopInput<K>, undefined> } }[DesktopAction]
export function parseDesktopMessage(action: unknown, payload?: unknown): DesktopMessage {
  if (typeof action !== 'string' || !Object.hasOwn(desktopContracts, action)) throw new Error('不支持的桌面操作。')
  const body = payload === undefined ? {} : payload
  if (JSON.stringify(body)?.length > 4 * 1024 * 1024) throw new Error('请求过大，请分批操作。')
  if (!record(body) || !desktopContracts[action as DesktopAction].accepts(body)) throw new Error('请求格式无效。')
  return { action, body } as DesktopMessage
}
