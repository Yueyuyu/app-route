import assert from 'node:assert/strict'
import { once } from 'node:events'
import { execFile } from 'node:child_process'
import fs from 'node:fs/promises'
import http from 'node:http'
import os from 'node:os'
import path from 'node:path'
import { promisify } from 'node:util'
import { _electron as electron } from 'playwright'
import electronPath from 'electron'
import { assertDesktopWindowFilled } from './lib/desktopViewport.mjs'
import { chooseAntOption } from './lib/antSelect.mjs'
import { closeDesktopProcess, sandboxEnvironment, waitForState } from './lib/testSandbox.mjs'

// 整条桌面路径使用真实后台。上游和所有可写用户目录均由本次测试持有。
const root = await fs.mkdtemp(path.join(os.tmpdir(), 'approute-desktop-routing-'))
const env = sandboxEnvironment(root)
const realPackage = process.argv[2]
const executablePath = realPackage ? path.resolve(realPackage) : electronPath
const args = [...(realPackage ? [] : [path.resolve('.runtime/desktop-stage')]), '--approute-test-background']
const app = { id: 'local-test-player', name: 'Routing fixture player', processes: ['Player.exe'],
  path: process.platform === 'darwin' ? '/Applications/Player.app/Contents/MacOS/Player' : 'C:\\Example\\Player.exe', mode: 'rule', source: 'manual', category: '其他应用' }
if (process.platform === 'darwin') app.processes = ['Player']
const sampleMusic = { ...app, id: 'fixture-qq-music', name: 'QQ 音乐', processes: ['QQMusic.exe'],
  path: process.platform === 'darwin' ? '/Applications/QQMusic.app/Contents/MacOS/QQMusic' : 'C:\\Example\\QQMusic.exe' }
const calls = []
const upstream = http.createServer((_request, response) => { calls.push('unexpected request'); response.writeHead(405).end() })
upstream.on('connect', (request, socket) => {
  calls.push(request.method + ' ' + request.url)
  socket.on('error', () => socket.destroy())
  socket.write('HTTP/1.1 200 Connection Established\r\n\r\n')
  socket.once('data', () => socket.end('HTTP/1.1 200 OK\r\nContent-Length: 2\r\nConnection: close\r\n\r\nok'))
})
let desktop
try {
  for (const dir of [env.HOME, env.APPDATA, env.LOCALAPPDATA, env.TEMP, env.APPROUTE_DATA_DIR]) await fs.mkdir(dir, { recursive: true })
  await fs.writeFile(path.join(env.APPROUTE_DATA_DIR, 'preferences.json'), JSON.stringify({ version: 1, language: 'zh-CN' }))
  await fs.writeFile(path.join(env.APPROUTE_DATA_DIR, 'inventory.json'), JSON.stringify({ version: 1, applications: [app, sampleMusic], favorites: [] }))
  const legacy = JSON.stringify({ managed: [app], pendingId: 'previous-version' })
  const history = path.join(env.APPROUTE_DATA_DIR, 'state.json')
  await fs.writeFile(history, legacy)
  const archiveId = '3da38e70-6005-403b-8e23-47bc60548e61'
  const snapshot = { revision: 'archived', managed: [] }
  const archiveText = JSON.stringify({ id: archiveId, createdAt: '2026-01-01T12:00:00Z', phase: 'confirmed', source: 'application', previous: snapshot, after: snapshot })
  const archiveDir = path.join(env.APPROUTE_DATA_DIR, 'transactions')
  await fs.mkdir(archiveDir)
  await fs.writeFile(path.join(archiveDir, archiveId + '.json'), archiveText)
  upstream.listen(0, '127.0.0.1')
  await once(upstream, 'listening')
  desktop = await electron.launch({ executablePath, args, env, timeout: 60000 })
  const page = await desktop.firstWindow()
  page.setDefaultTimeout(15000)
  const errors = []
  page.on('pageerror', e => errors.push(e.message))
  const current = () => page.evaluate(() => window.appRoute.request('integration.status'))
  for (const [language, label, settings] of [['en', 'English', 'Endpoint settings'], ['ja', '日本語', '接続先の設定'], ['fr', 'Français', 'Paramètres des points d’accès'], ['zh-CN', '简体中文', '入口设置']]) {
    await chooseAntOption(page, page.locator('.language-switcher'), label)
    await page.waitForFunction(expected => document.documentElement.lang === expected, language)
    await page.getByRole('button', { name: settings, exact: true }).waitFor()
  }
  await assertDesktopWindowFilled(desktop, page, '应用管理')
  const nav = label => page.locator('.sidebar').getByRole('menuitem', { name: label })
  await page.locator('.bento-grid .bento-hero').waitFor()
  assert.equal(await page.locator('.bento-grid > .bento-card').count(), 3)
  await page.locator('.smart-rec-banner').waitFor()
  await page.locator('.sidebar .integration-status').click()
  const quick = page.getByRole('region', { name: '连接概况' })
  await quick.getByText('正在监听的入口').waitFor()
  await quick.getByRole('button', { name: '查看详情' }).click()
  const inspector = page.getByRole('dialog', { name: '连接详情与恢复' })
  await inspector.locator('.connection-hero').waitFor()
  await inspector.getByRole('tab', { name: '规则与验证' }).click()
  await inspector.getByText('有转发记录的入口').waitFor()
  await inspector.getByRole('tab', { name: '恢复与诊断' }).click()
  await inspector.getByRole('button', { name: '网络自检' }).click()
  await inspector.getByText('已核对本机监听端口。').waitFor()
  await page.keyboard.press('Escape')
  await inspector.waitFor({ state: 'hidden' })
  await nav('使用帮助').click()
  await page.locator('.help-cards article').first().waitFor()
  assert.equal(await page.locator('.help-cards article').count(), 3)
  await page.getByText('应用找不到代理设置怎么办？').click()
  await page.getByText(/只在 AppRoute 里点击联网方式无法接管/).waitFor()
  await nav('设置与备份').click()
  await page.locator('.client-discovery-card').getByRole('heading', { name: '多代理客户端自动识别' }).waitFor()
  await nav('应用管理').click()
  await page.locator('.list-search input').fill(app.name)
  await page.getByRole('button', { name: '入口设置', exact: true }).click()
  const drawer = page.getByRole('dialog').filter({ has: page.getByRole('combobox', { name: '选择上游方式' }) })
  assert.equal((await current()).localRouting.upstream.mode, 'auto')
  await drawer.getByText('自动识别', { exact: true }).waitFor()
  assert.equal(await drawer.getByRole('spinbutton').count(), 0)
  await chooseAntOption(page, drawer.locator('.ant-select'), '手动指定端口')
  await drawer.getByRole('spinbutton').fill(String(upstream.address().port))
  await drawer.getByRole('button', { name: /^保\s*存$/ }).click()
  await drawer.waitFor({ state: 'hidden' })
  const row = page.locator('tr.ant-table-row').filter({ hasText: app.name })
  await row.getByText('使用上游', { exact: true }).last().click()
  const ready = await waitForState('应用监听已就绪', current, s => s.localRouting.entries.some(entry => entry.id === app.id && entry.listening), { timeout: 15000 })
  const endpoint = ready.localRouting.entries[0].port
  assert.equal(ready.recoveryReady, true)
  assert.equal(ready.localRouting.legacyCount, 1)
  await row.getByRole('button', { name: app.name + '：尚无转发记录，查看说明' }).waitFor()
  await nav('分流规则').click()
  await page.locator('.rules-overview .rules-kpi').first().waitFor()
  assert.equal(await page.locator('.rules-overview .rules-kpi').count(), 3)
  await page.locator('.rules-table').getByText(app.name, { exact: true }).waitFor()
  await page.getByRole('tab', { name: /域名例外/ }).click()
  await page.getByText(/暂无域名例外/).waitFor()
  await page.getByRole('tab', { name: /临时分流/ }).click()
  await page.getByText(/本地入口会保留到手动停用/).waitFor()
  await page.getByRole('button', { name: '操作记录', exact: true }).click()
  const archive = page.getByRole('dialog', { name: '操作记录' })
  await archive.getByText('手动设置', { exact: true }).waitFor()
  assert.equal(await archive.getByRole('button', { name: '撤销这次修改' }).count(), 0)
  await page.keyboard.press('Escape')
  await archive.waitFor({ state: 'hidden' })
  await nav('应用管理').click()
  await row.getByRole('button', { name: '如何接入', exact: true }).last().click()
  const details = page.getByRole('dialog').filter({ has: page.getByRole('heading', { name: '应用专用入口' }) })
  await details.getByText('127.0.0.1:' + endpoint, { exact: true }).waitFor()
  await details.locator('.detail-app-heading').getByRole('heading', { name: app.name }).waitFor()
  await details.getByText('程序位置与来源', { exact: true }).waitFor()
  await details.getByText(/这个入口还没有成功转发记录/).waitFor()
  await new Promise((resolve, reject) => {
    const req = http.get({ host: '127.0.0.1', port: endpoint, path: 'http://fixture.example/media', agent: false }, resp => {
      let body = ''
      resp.on('data', chunk => { body += chunk })
      resp.on('end', () => { if (resp.statusCode === 200 && body === 'ok') resolve(); else reject(Error('unexpected proxy response')) })
      resp.on('error', reject)
    })
    req.setTimeout(5000, () => req.destroy(Error('endpoint timed out')))
    req.on('error', reject)
  })
  await details.getByRole('button', { name: '检查这个应用' }).click()
  await details.getByRole('region', { name: '应用检查结果' }).waitFor()
  await details.getByText(/此入口最近转发成功/).waitFor()
  assert.deepEqual(calls, ['CONNECT fixture.example:80'])
  await assert.rejects(page.evaluate(() => window.appRoute.request('integration.recover', { applicationId: 'one' })), /格式/)
  await assert.rejects(page.evaluate(revision => window.appRoute.request('integration.sync-saved', { revision }), (await current()).revision), /上游/)
  assert.equal((await current()).localRouting.entries[0].port, endpoint)
  await page.keyboard.press('Escape')
  await details.waitFor({ state: 'hidden' })
  await page.getByRole('button', { name: '入口设置', exact: true }).click()
  await chooseAntOption(page, drawer.locator('.ant-select'), '自动识别')
  await drawer.getByRole('button', { name: /^保\s*存$/ }).click()
  await drawer.waitFor({ state: 'hidden' })
  await row.getByRole('button', { name: app.name + '：等待代理客户端，查看说明', exact: true }).waitFor()
  assert.equal((await current()).localRouting.entries[0].port, endpoint)
  const kit = path.join(env.APPROUTE_DATA_DIR, 'recovery')
  await promisify(execFile)(path.join(kit, process.platform === 'win32' ? 'node.exe' : 'node'), [path.join(kit, 'recovery.cjs'), 'recover'], { env, windowsHide: true, timeout: 10000 })
  await waitForState('离线恢复关闭监听端口', current, s => s.managed.length === 0 && s.localRouting.entries.length === 0)
  assert.equal(await fs.readFile(history, 'utf8'), legacy)
  assert.equal(await fs.readFile(path.join(archiveDir, archiveId + '.json'), 'utf8'), archiveText)
  assert.deepEqual(errors, [])
  assert.equal(await desktop.evaluate(({ BrowserWindow }) => BrowserWindow.getAllWindows().some(w => w.isVisible())), false)
  console.log('桌面验收通过：首页三张卡、连接概况、自检、规则表与只读历史、帮助、客户端检测、应用详情、单应用诊断、四语界面、默认自动识别、手动端口转发、切回自动时保留应用入口、上游等待状态、离线恢复及历史文件一致。')
} finally {
  if (desktop) await closeDesktopProcess(desktop, 15000)
  upstream.closeAllConnections()
  upstream.close()
  await fs.rm(root, { recursive: true, force: true, maxRetries: 8, retryDelay: 100 })
}
