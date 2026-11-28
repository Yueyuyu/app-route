import fs from 'node:fs/promises'
import path from 'node:path'
import assert from 'node:assert/strict'
import { _electron as electron } from 'playwright'
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'
import { sandboxEnvironment } from './lib/testSandbox.mjs'
import { waitForAntMotion } from './lib/antSelect.mjs'

// 使用最终打包的主进程、预加载和后台；独立数据目录，CI 没有日常 Clash Party 配置。
if (!process.env.CI) throw new Error('干净环境验收只在 CI 执行。')
const mac = process.platform === 'darwin'
const folder = path.resolve('release', `AppRoute-${process.platform}-${process.arch}`)
const executablePath = path.join(folder, mac ? 'AppRoute.app/Contents/MacOS/AppRoute' : 'AppRoute.exe')
const resources = path.join(folder, mac ? 'AppRoute.app/Contents/Resources/app' : 'resources/app')
if (mac) {
  const identifier = execFileSync('/usr/bin/plutil', ['-extract', 'CFBundleIdentifier', 'raw', path.join(folder, 'AppRoute.app/Contents/Info.plist')], { encoding: 'utf8' }).trim()
  assert.equal(identifier, 'com.approute.desktop')
}
const profile = await fs.mkdtemp(path.resolve('.runtime/packaged-verification-'))
const env = sandboxEnvironment(profile)
for (const folder of [env.HOME, env.APPDATA, env.LOCALAPPDATA, env.TEMP, env.APPROUTE_DATA_DIR]) await fs.mkdir(folder, { recursive: true })
const info = JSON.parse(await fs.readFile(path.join(resources, 'ui/build-info.json'), 'utf8'))
assert.equal(info.dirty, false, '发布产物必须来自干净提交')
const sourceHash = createHash('sha256').update(await fs.readFile(process.execPath)).digest('hex')
const bundledHash = createHash('sha256').update(await fs.readFile(path.join(resources, 'runtime', mac ? 'node' : 'node.exe'))).digest('hex')
// Mac ad-hoc 签名会改写 Mach-O 的签名段，运行时需以执行结果而非签名前哈希确认。
if (!mac) assert.equal(bundledHash, sourceHash)
let desktop
try {
  desktop = await electron.launch({ executablePath, env, timeout: 60000 })
  const page = await desktop.firstWindow()
  const errors = []; page.on('pageerror', e => errors.push(e.message))
  await page.locator('.sidebar .about-app-trigger').waitFor({ timeout: 60000 })
  const state = await page.evaluate(async () => ({ status: await window.appRoute.request('integration.status'), language: await window.appRoute.request('language.read'), platform: window.appRoute.platform }))
  assert.equal(state.status.connected, true); assert.equal(state.status.managed.length, 0)
  assert.deepEqual(state.status.localRouting.entries, []); assert.equal(state.status.localRouting.upstreamPort, undefined)
  assert.equal(state.status.localRouting.upstream.mode, 'auto'); assert.equal(state.status.localRouting.upstream.state, 'unavailable')
  assert.equal(state.platform, process.platform); assert.equal(state.language.language, 'system')
  await page.locator('.sidebar .about-app-trigger').click(); await page.locator('.about-build-date').waitFor()
  assert.ok((await page.locator('.about-app-version').innerText()).includes(info.version))
  // 字体出现早于 Ant Dialog 的动画结束和焦点接管；Esc 必须发给已就绪的弹窗。
  await waitForAntMotion(page, page.locator('.about-app-modal'))
  await page.waitForFunction(() => Boolean(document.activeElement?.closest('.about-app-modal')))
  await page.keyboard.press('Escape'); await page.locator('.about-app-content').waitFor({ state: 'hidden' })
  assert.deepEqual(errors, [])
  await fs.mkdir('output', { recursive: true })
  await page.screenshot({ path: `output/packaged-${process.platform}-${process.arch}.png` })
  await fs.writeFile('output/packaged-check.json', JSON.stringify({ checkedAt: new Date().toISOString(), platform: process.platform, architecture: process.arch, build: info, cleanStart: true, backendReachable: true, aboutAndEscape: true, realClashRoutingVerified: false }, null, 2))
} catch (error) {
  const page = desktop?.windows()[0]
  if (page) {
    await page.screenshot({ path: `output/packaged-${process.platform}-${process.arch}-failure.png` }).catch(() => {})
    await fs.writeFile('output/packaged-failure.json', JSON.stringify({ platform: process.platform, build: info, focus: await page.evaluate(() => ({ tag: document.activeElement?.tagName, inDialog: Boolean(document.activeElement?.closest('[role=dialog]')) })) }, null, 2)).catch(() => {})
  }
  throw error
} finally { await desktop?.close(); await fs.rm(profile, { recursive: true, force: true, maxRetries: 6, retryDelay: 100 }) }
