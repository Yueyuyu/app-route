import { readRoutingHistory } from '../services/routingHistory.ts'
import { diagnosticExport } from '../services/diagnosticExport.ts'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import { ApplicationIconService } from '../services/applicationIconService.ts'
import { InventoryPreferencesStore } from '../services/inventoryPreferences.ts'
import { existsSync } from 'node:fs'
import { WindowsProcessRouter } from '../platform/windows/processRouter.ts'
import { LocalRoutingService } from '../services/localRoutingService.ts'
import { localRoutingAction } from '../services/localRoutingActions.ts'
import { appRouteDataDirectory } from '../platform/paths.ts'
import { installRecoveryKit } from '../recovery/recoveryKit.ts'
import { SettingsTransferService } from '../services/settingsTransfer.ts'
import { SettingsScenarios } from '../services/settingsScenarios.ts'
import { UpgradeVerificationService } from '../services/upgradeVerification.ts'
import { scanApplications } from '../platform/applications.ts'
import { runningApplications } from '../platform/applications.ts'
import { parseDesktopMessage, type DesktopMessage } from '../../shared/desktopContract.ts'
import type { ApplicationScanResult } from '../../shared/application.ts'

// 后台使用随桌面包携带的真正 Node 运行时，离线恢复复制同一运行时，不复制 Electron.exe。
const resources = path.dirname(fileURLToPath(import.meta.url))
const dataRoot = appRouteDataDirectory()
const windowsRouting = process.platform === 'win32' && process.arch === 'x64' && !process.env.APPROUTE_TEST_SANDBOX && !process.env.APPROUTE_DATA_DIR
  && existsSync(path.join(resources, 'windows', 'network', 'AppRoute.NetworkSetup.exe'))
  ? new WindowsProcessRouter(dataRoot, path.join(resources, 'windows', 'network')) : undefined
const service = new LocalRoutingService(dataRoot, undefined, () => installRecoveryKit(dataRoot, path.join(resources, 'recovery.cjs')), undefined, windowsRouting)
const icons = new ApplicationIconService({ scan: () => scanApplications(path.join(resources, 'windows', 'scan-applications.ps1')) })
const inventory = new InventoryPreferencesStore(service.root)
const settings = new SettingsTransferService(service, async () => (await scan(true)).applications)
const scenarios = new SettingsScenarios(settings)
const upgrade = new UpgradeVerificationService(settings)
let cachedScan: ApplicationScanResult | undefined
let lastScan = 0, mutations = 0, disconnected = false, upgradePreparing = false
async function scan(force = false) {
  if (!force && cachedScan && Date.now() - lastScan < 60000) return cachedScan
  const result = await service.timings.measure('应用扫描', () => icons.scanApplications()); cachedScan = result; lastScan = Date.now(); return result
}
async function dispatch(message: DesktopMessage) {
  const { action, body } = message
  if (action === 'integration.history') return readRoutingHistory(dataRoot, 'archive')
  if (action === 'integration.diagnostics-export') return diagnosticExport(await service.status())
  if (action.startsWith('integration.')) return localRoutingAction(service, action.slice('integration.'.length), body)
  switch (action) {
    case 'updates.prepare': {
      if (body.installing === true) {
        if (checking) throw new Error('后台操作尚未结束，请稍后更新。')
        upgradePreparing = true
      }
      try { return await upgrade.prepare(body.fromVersion, body.targetVersion) }
      catch (error) { upgradePreparing = false; throw error }
    }
    case 'updates.status': return upgrade.check(body.currentVersion)
    case 'applications.scan': return scan(body.force === true)
    case 'applications.running': return runningApplications()
    case 'inventory.read': return inventory.read()
    case 'inventory.write': return inventory.write(body)
    case 'settings.snapshot': return settings.snapshot()
    case 'settings.scenarios': return scenarios.list()
    case 'settings.scenario-prepare': return scenarios.prepare()
    case 'settings.scenario-save': return scenarios.save(body)
    case 'settings.scenario-preview': return scenarios.preview(body.id, body.fingerprint)
    case 'settings.scenario-delete': return scenarios.remove(body.id, body.fingerprint)
    case 'settings.preview': return settings.previewText(body.text)
    case 'settings.path-preview': return settings.previewMissingPaths()
    case 'settings.bind': return settings.bind(body)
    case 'settings.import': return settings.import(body)
    case 'settings.backups': return settings.backups.list()
    case 'settings.backup-create': return { id: await settings.backups.create(await settings.snapshot(), 'manual') }
    case 'settings.backup-preview': {
      const backup = await settings.backups.read(body.id)
      if (!backup.restorable || backup.fingerprint !== body.fingerprint) throw new Error('备份已变化或属于未完成事务，请刷新列表。')
      return settings.preview(backup.snapshot)
    }
    case 'settings.backup-delete': return settings.backups.remove(body.id, body.fingerprint)
    case 'settings.backup-export': {
      const backup = await settings.backups.read(body.id)
      if (!backup.restorable || backup.fingerprint !== body.fingerprint) throw new Error('备份已变化或属于未完成事务，请刷新列表。')
      return backup.snapshot
    }
    case 'icons.state': return icons.state()
    case 'icons.scan': await scan(true); return icons.state()
    case 'icons.register': return icons.register(body.applications)
    case 'icons.replace': return icons.replace(body.key, body.data)
    case 'icons.reset': return icons.reset(body.key)
    case 'icons.image': return (await icons.image(body.directory, body.hash)).toString('base64')
    default: throw new Error('不支持的后台操作。')
  }
}
export function safeDesktopError(error: unknown) {
  return error instanceof Error && !(error as NodeJS.ErrnoException).code && !(error instanceof SyntaxError) && /^[\u4e00-\u9fff]/.test(error.message) ? error.message : '本机操作失败，请重试；网络异常时可使用独立恢复入口。'
}
process.on('message', async (request: { id: number; action?: unknown; body?: unknown }) => {
  if (!request || !Number.isSafeInteger(request.id)) return
  let mutation = false
  try {
    const message = parseDesktopMessage(request.action, request.body)
    const action = message.action
    mutation = action === 'updates.prepare' || action.startsWith('settings.') || action.startsWith('integration.') && !['integration.status', 'integration.diagnose', 'integration.history'].includes(action)
    if (mutation) mutations++
    const value = await dispatch(message)
    if (process.connected) process.send?.({ id: request.id, value })
  }
  catch (error) { if (process.connected) process.send?.({ id: request.id, error: safeDesktopError(error) }) }
  finally { if (mutation) mutations--; if (disconnected && !mutations && !checking) process.exit(0) }
})
// 即使窗口隐藏，也要发现离线恢复工具已停用的本地入口。
let checking = false
const monitor = setInterval(async () => {
  if (mutations || checking || disconnected || upgradePreparing) return
  checking = true
  try { await service.status(); await service.refreshProcessFamilies() }
  catch { /* 下次刷新继续核对本地入口。 */ }
  finally { checking = false; if (disconnected && !mutations) process.exit(0) }
}, 3000)
mutations++
void service.prepareRecovery().catch(() => {}).finally(() => {
  mutations--; if (disconnected && !mutations && !checking) process.exit(0)
})
process.on('disconnect', () => { disconnected = true; clearInterval(monitor); service.close(); if (!mutations && !checking) process.exit(0) })
