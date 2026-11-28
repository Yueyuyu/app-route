import type { DomainException } from './domainExceptions.ts'
import type { RouteMode } from './application.ts'
import type { LanguagePreference } from './i18n/index.ts'
import type { ProxyStrategy } from './proxyStrategy.ts'
import type { UpstreamPreference } from './upstream.ts'

export interface SettingsApplication { name: string; path?: string; category: string; mode: RouteMode; favorite?: boolean; localPort?: number; domainExceptions?: DomainException[] }
export interface SettingsSnapshot {
  app: 'AppRoute'; kind: 'approute-settings'; version: 1; createdAt: string
  applications: SettingsApplication[]
  scope?: 'routing'
  localUpstream?: UpstreamPreference
  language?: LanguagePreference
  proxyStrategy?: ProxyStrategy
  missingTargetAction?: 'block' | 'original'
}
export interface ImportRow extends SettingsApplication {
  key: string; currentMode: RouteMode; configured: boolean; available: boolean; reason?: string
  localPath?: string; manualBinding?: boolean; canBind?: boolean; replacingPath?: string
  differences: SettingsDifference[]
}
export interface SettingsDifference { field: 'name' | 'category' | 'mode' | 'favorite' | 'path' | 'domainExceptions' | 'localPort'; before: string | boolean; after: string | boolean }
export interface ImportCandidate { key: string; name: string; path: string }
export interface SettingsBindingRequest { token: string; key: string; candidate: string }
export interface SettingsPreview {
  token: string; createdAt: string; rows: ImportRow[]; language?: LanguagePreference
  proxyStrategy?: ProxyStrategy; currentGroup?: string; affectedProxyCount: number
  localUpstream?: UpstreamPreference; currentUpstream?: UpstreamPreference
  candidates: ImportCandidate[]; currentLanguage: LanguagePreference; currentStrategy?: ProxyStrategy
}
export interface SettingsImportRequest {
  token: string; keys: string[]; applyRouting: boolean; restoreStrategy: boolean; restoreLanguage: boolean
  restoreUpstream?: boolean
}
export interface SettingsImportResult { imported: number; routingApplied: boolean; backupId: string; warnings: string[] }
export interface SettingsBackup {
  id: string; createdAt: string; kind: 'manual' | 'before-import' | 'before-upgrade' | 'routing'; count: number
  bytes: number; valid: boolean; restorable: boolean; fingerprint: string
}
