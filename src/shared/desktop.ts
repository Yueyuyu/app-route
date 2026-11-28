import type { Application } from './application.ts'
import type { UpdateDownload } from './updates.ts'

import type { DesktopAction, DesktopArgs, DesktopResult } from './desktopContract.ts'
export type { DesktopAction } from './desktopContract.ts'
export interface InventoryPreferences { version: 1; applications: Application[]; favorites: string[]; revision?: string }
export interface RunningApplicationProcess { path: string; pid: number; parentPid: number }
export type DesktopDestination = 'configured' | 'running' | 'connection'
export interface DesktopBridge {
  platform?: string
  request<K extends DesktopAction>(action: K, ...args: DesktopArgs<NoInfer<K>>): Promise<DesktopResult<K>>
  onRefresh(callback: () => void): () => void
  onResume?(callback: () => void): () => void
  onUpdateDownload?(callback: (state: UpdateDownload) => void): () => void
  onNavigate?(callback: (destination: DesktopDestination) => void): () => void
}
declare global { interface Window { appRoute?: DesktopBridge } }
