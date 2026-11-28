import { execFileSync } from 'node:child_process'
import fs from 'node:fs/promises'
import path from 'node:path'
import { build } from 'rolldown'
import { packager } from '@electron/packager'
import { buildWindowsRouting } from './build-windows-routing.mjs'

const root = process.cwd()
const windowsProcessPreview = process.platform === 'win32' && process.argv.includes('--windows-process-routing-preview')
const stageName = windowsProcessPreview ? 'desktop-stage-process-preview' : 'desktop-stage'
const stage = path.join(root, '.runtime', stageName)
const output = windowsProcessPreview ? path.join(root, 'release', 'windows-process-routing-preview') : path.join(root, 'release')
const manifest = JSON.parse(await fs.readFile(path.join(root, 'package.json'), 'utf8'))
if (!['win32', 'darwin'].includes(process.platform) || !process.version.startsWith('v24.')) throw new Error('桌面打包需要 Windows 或 macOS 和 Node.js 24。')
await fs.mkdir(stage, { recursive: true })
await build({ input: 'src/main/desktop/main.ts', platform: 'node', external: ['electron', /^node:/], output: { file: path.join(stage, 'main.cjs'), format: 'cjs', codeSplitting: false } })
await build({ input: 'src/preload/index.ts', platform: 'node', external: ['electron'], output: { file: path.join(stage, 'preload.cjs'), format: 'cjs', codeSplitting: false } })
await build({ input: 'src/main/desktop/backend.ts', platform: 'node', external: [/^node:/], output: { file: path.join(stage, 'backend.mjs'), format: 'esm', codeSplitting: false } })
// Vite 的文件名包含内容哈希。复用暂存区时必须清除上一版的界面资源。
const stagedUi = path.join(stage, 'ui')
if (await fs.realpath(stage) !== path.join(await fs.realpath(root), '.runtime', stageName)) throw new Error('桌面暂存目录超出项目范围。')
await fs.rm(stagedUi, { recursive: true, force: true })
await fs.cp(path.join(root, 'dist'), stagedUi, { recursive: true })
const windowsResources = path.join(stage, 'windows')
await fs.mkdir(windowsResources, { recursive: true })
if (await fs.realpath(windowsResources) !== path.join(await fs.realpath(stage), 'windows')) throw new Error('Windows 资源目录超出桌面暂存范围。')
const networkResources = path.join(windowsResources, 'network')
// 清除旧版暂存产物，避免常规构建意外包含实验组件。
await fs.rm(networkResources, { recursive: true, force: true })
if (windowsProcessPreview) await buildWindowsRouting(networkResources)
for (const file of ['scan-applications.ps1', 'extract-application-icon.ps1']) await fs.copyFile(path.join(root, 'src/main/platform/windows', file), path.join(stage, 'windows', file))
await fs.copyFile(path.join(root, '.runtime', 'recovery.cjs'), path.join(stage, 'recovery.cjs'))
await fs.mkdir(path.join(stage, 'runtime'), { recursive: true })
await fs.copyFile(process.execPath, path.join(stage, 'runtime', process.platform === 'win32' ? 'node.exe' : 'node'))
const licenseCandidates = [path.join(path.dirname(process.execPath), 'LICENSE'), path.resolve(path.dirname(process.execPath), '../LICENSE'), path.resolve(path.dirname(process.execPath), '../share/doc/node/LICENSE')]
const nodeLicense = (await Promise.all(licenseCandidates.map(async file => await fs.access(file).then(() => file, () => null)))).find(Boolean)
if (!nodeLicense) throw new Error('缺少随 Node 分发的许可证。')
await fs.copyFile(nodeLicense, path.join(stage, 'runtime', 'LICENSE-Node.txt'))
await fs.mkdir(path.join(stage, 'licenses'), { recursive: true })
for (const [name, file] of [['yaml', 'LICENSE'], ['pngjs', 'LICENSE'], ['react', 'LICENSE'], ['react-dom', 'LICENSE'], ['antd', 'LICENSE'], ['@ant-design/icons', 'LICENSE']]) {
  await fs.copyFile(path.join(root, 'node_modules', name, file), path.join(stage, 'licenses', `${name.replaceAll('/', '-')}.txt`))
}
await fs.copyFile(path.join(root, 'LICENSE'), path.join(stage, 'LICENSE'))
await fs.copyFile(path.join(root, 'THIRD_PARTY_NOTICES.md'), path.join(stage, 'THIRD_PARTY_NOTICES.md'))
await fs.writeFile(path.join(stage, 'package.json'), JSON.stringify({ name: 'app-route', productName: 'AppRoute', version: manifest.version, main: 'main.cjs', private: true, author: 'AppRoute contributors', license: 'MIT' }, null, 2))
if (!process.argv.includes('--stage-only')) {
  // 只输出到仓库 release 目录；不清理已安装应用或用户数据。
  const paths = await packager({ dir: stage, out: output, name: 'AppRoute', executableName: 'AppRoute', platform: process.platform, arch: process.arch,
    appBundleId: 'com.approute.desktop', appCategoryType: 'public.app-category.utilities',
    electronVersion: manifest.devDependencies.electron, icon: process.platform === 'darwin' ? await macIcon() : path.join(root, 'public', 'favicon.ico'), asar: false, prune: false, overwrite: true,
    win32metadata: { CompanyName: 'AppRoute contributors', FileDescription: 'AppRoute 应用分流', ProductName: 'AppRoute', OriginalFilename: 'AppRoute.exe' } })
  if (process.platform === 'darwin') {
    const app = path.join(paths[0], 'AppRoute.app')
    execFileSync('/usr/bin/codesign', ['--force', '--deep', '--sign', '-', app], { stdio: 'inherit' })
    execFileSync('/usr/bin/codesign', ['--verify', '--deep', '--strict', app], { stdio: 'inherit' })
  }
  console.log(`桌面应用已打包：${paths[0]}`)
} else console.log('桌面资源已构建。')

async function macIcon() {
  const iconset = path.join(root, '.runtime', 'AppRoute.iconset')
  await fs.mkdir(iconset, { recursive: true })
  const source = path.join(root, 'public', 'brand', 'app-route-512.png')
  for (const size of [16, 32, 128, 256, 512]) for (const scale of [1, 2]) {
    execFileSync('/usr/bin/sips', ['-z', String(size * scale), String(size * scale), source, '--out', path.join(iconset, 'icon_' + size + 'x' + size + (scale === 2 ? '@2x' : '') + '.png')], { stdio: 'ignore' })
  }
  const output = path.join(root, '.runtime', 'AppRoute.icns')
  execFileSync('/usr/bin/iconutil', ['-c', 'icns', iconset, '-o', output])
  return output
}
