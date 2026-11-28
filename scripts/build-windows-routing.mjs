import fs from 'node:fs/promises'
import path from 'node:path'
import { createHash } from 'node:crypto'
import { execFileSync } from 'node:child_process'

const root = process.cwd()
const cache = path.join(root, '.runtime/windows-app-routing')
const sourceCommit = '8cb9dceeed582fcd7c2baed8d20eec34934732fc'
const source = path.join(root, 'src/main/platform/windows')
const ps = (script, env) => execFileSync('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', "$ErrorActionPreference='Stop';" + script], { env: { ...process.env, PSModulePath: path.join(process.env.SystemRoot, 'System32/WindowsPowerShell/v1.0/Modules') + ';' + (process.env.PSModulePath ?? ''), ...env }, windowsHide: true, stdio: 'inherit' })
const hash = data => createHash('sha256').update(data).digest('hex')
async function archive(file, url, expected, subdir, entry) {
  const destination = path.join(cache, file)
  let data = await fs.readFile(destination).catch(() => null)
  if (!data || hash(data) !== expected) {
    const response = await fetch(url, { signal: AbortSignal.timeout(120000) })
    if (!response.ok) throw Error('下载 Windows 分流构建依赖失败 ' + response.status)
    data = Buffer.from(await response.arrayBuffer())
    if (hash(data) !== expected) throw Error('Windows 分流构建依赖校验失败')
    await fs.writeFile(destination, data)
  }
  // 每次从已核对的压缩包建立独立编译目录，避免使用缓存中被改动的源文件。
  const directory = path.join(subdir, entry)
  ps('Expand-Archive -LiteralPath $env:APPROUTE_ARCHIVE -DestinationPath $env:APPROUTE_EXTRACT', { APPROUTE_ARCHIVE: destination, APPROUTE_EXTRACT: directory })
  return directory
}
function replaceOnce(text, pattern, replacement) {
  if (!pattern.test(text)) throw Error('上游源代码已经变化，需要重新核对 Windows 平台补丁。')
  return text.replace(pattern, () => replacement)
}
export async function buildWindowsRouting(output) {
  if (process.platform !== 'win32' || process.arch !== 'x64') throw Error('当前 Windows 分流组件需要 Windows x64。')
  await fs.mkdir(cache, { recursive: true })
  const work = await fs.mkdtemp(path.join(cache, 'build-'))
  try {
    const [engineRoot, driverRoot] = await Promise.all([
      archive('engine-source.zip', 'https://codeload.github.com/InterceptSuite/ProxyBridge/zip/' + sourceCommit,
        '753b59b352e33611ee7b1fd5737cfb73ae37a9c96bb58479a20925d7dbec05d8', work, 'engine'),
      archive('WinDivert-2.2.2-A.zip', 'https://github.com/basil00/WinDivert/releases/download/v2.2.2/WinDivert-2.2.2-A.zip',
        '63cb41763bb4b20f600b6de04e991a9c2be73279e317d4d82f237b150c5f3f15', work, 'driver'),
    ])
    const vendor = path.join(engineRoot, 'ProxyBridge-' + sourceCommit)
    const c = path.join(vendor, 'Windows/src')
    const wd = path.join(driverRoot, 'WinDivert-2.2.2-A')
    const driver = path.join(wd, 'x64/WinDivert64.sys')
    ps("if ((Get-FileHash -LiteralPath $env:APPROUTE_DRIVER).Hash -ne '8DA085332782708D8767BCACE5327A6EC7283C17CFB85E40B03CD2323A90DDC2' -or (Get-AuthenticodeSignature -LiteralPath $env:APPROUTE_DRIVER).Status -ne 'Valid') { throw 'WinDivert signature or digest invalid' }", { APPROUTE_DRIVER: driver })
    const read = async name => (await fs.readFile(path.join(c, name), 'utf8')).replaceAll('\r\n', '\n')
    let main = await read('ProxyBridge.c')
    main = replaceOnce(main, /\/\/ Windows Firewall rule for the relay\.[\s\S]*?(?=PROXYBRIDGE_API BOOL ProxyBridge_Start)/, '')
    main = replaceOnce(main, /    g_fw_thread = CreateThread\([^\n]*\n/, '')
    main = replaceOnce(main, /    if \(g_fw_thread != NULL\)\n    \{[^}]*}\n/, '')
    main = replaceOnce(main, /    if \(g_has_domain_rules\)\n        flush_dns_resolver_cache\(\);/, '')
    // AppRoute 只用明确提供的目的地，不采集整台电脑的 DNS 映射。
    main = main.replace(/snoop_dns_response\([^;]*\);/g, '(void)0;')
    // 任一中继端口冲突时应在打开网络驱动前失败，避免使用其他程序已监听的端口。
    main = replaceOnce(main, /    if \(any_socks5_config\(\)\)\n    \{\n        udp_relay_thread/, '    {\n        udp_relay_thread')
    main = replaceOnce(main, /    Sleep\(500\);\n\n    \/\/ "not impostor"/, '    extern volatile LONG approute_tcp_ready, approute_udp_ready;\n    for (int i=0; i<100 && (!approute_tcp_ready || !approute_udp_ready); ++i) Sleep(25);\n    if (!approute_tcp_ready || !approute_udp_ready) { running = FALSE; return FALSE; }\n\n    // "not impostor"')
    let relay = await read('pb_relay.c')
    relay = 'volatile long approute_tcp_ready = 0, approute_udp_ready = 0;\n' + relay.replaceAll('SO_REUSEADDR','SO_EXCLUSIVEADDRUSE')
    relay = replaceOnce(relay, /    \/\/ Try initial UDP ASSOCIATE/, '    if (udp_relay_socket6 != INVALID_SOCKET) InterlockedExchange(&approute_udp_ready, 1);\n    // Try initial UDP ASSOCIATE')
    relay = replaceOnce(relay, /    log_message\("Local proxy listening on port/, '    if (listen_sock6 != INVALID_SOCKET) InterlockedExchange(&approute_tcp_ready, 1);\n    log_message("Local proxy listening on port')
    // 只有送往 AppRoute 自有 HTTP 入口的 CONNECT 携带本次会话的进程凭据，SOCKS 上游不接收它。
    relay = replaceOnce(relay, /        int rc = is_ipv6\n            \? http_connect_v6/, '        PROXY_CONFIG scoped = *proxy;\n        char full[MAX_PROCESS_NAME] = {0};\n        if (get_process_name_from_pid(meta.pid, full, sizeof(full))) snprintf(scoped.username, sizeof(scoped.username), "%u/%u/%s", meta.pid, meta.rule_id, extract_filename(full));\n        proxy = &scoped;\n        int rc = is_ipv6\n            ? http_connect_v6')
    await fs.writeFile(path.join(c, 'pb_relay.c'), relay)
    await fs.writeFile(path.join(c, 'ProxyBridge.c'), main)
    let proc = await read('pb_process.c')
    proc = replaceOnce(proc, /BOOL get_process_name_from_pid\(/, (await fs.readFile(path.join(source, 'network/processOwner.c'), 'utf8')) + '\nBOOL get_process_name_from_pid(')
    proc = replaceOnce(proc, /    if \(QueryFullProcessImageNameW\(/, '    if (!app_route_process_allowed(hProcess)) { CloseHandle(hProcess); return FALSE; }\n    if (QueryFullProcessImageNameW(')
    proc = proc.replaceAll('return process_basename_from_snapshot(pid, name, name_size);', 'return FALSE;')
    await fs.writeFile(path.join(c, 'pb_process.c'), proc)
    const pf86 = process.env['ProgramFiles(x86)']
    const vswhere = path.join(pf86, 'Microsoft Visual Studio/Installer/vswhere.exe')
    const found = (process.env.VCToolsInstallDir ? [] : [path.join(pf86, 'Microsoft Visual Studio/2022/BuildTools/VC/Auxiliary/Build/vcvars64.bat')])
    try {
      const lines = execFileSync(vswhere, ['-latest', '-products', '*', '-requires', 'Microsoft.VisualStudio.Component.VC.Tools.x86.x64', '-property', 'installationPath'], { encoding: 'utf8' }).trim()
      if (lines) found.unshift(path.join(lines, 'VC/Auxiliary/Build/vcvars64.bat'))
    } catch { /* 已激活的 MSVC 环境同样适用。 */ }
    const vcvars = (await Promise.all(found.map(async file => await fs.access(file).then(() => file, () => '')))).find(Boolean)
    const compilerArgs = ['/nologo','/O2','/MT','/GS','/guard:cf','/utf-8','/LD','/D_CRT_SECURE_NO_WARNINGS','/D_WINSOCK_DEPRECATED_NO_WARNINGS','/DPROXYBRIDGE_EXPORTS','/DNDEBUG','/I"' + path.join(wd, 'include') + '"',
      ...(await fs.readdir(c)).filter(name => name.endsWith('.c')).map(name => '"' + path.join(c, name) + '"'),
      '/link','/DYNAMICBASE','/NXCOMPAT','/guard:cf','"' + path.join(wd, 'x64/WinDivert.lib') + '"','ws2_32.lib','iphlpapi.lib','advapi32.lib','/OUT:AppRoute.Transport.dll']
    await fs.writeFile(path.join(work, 'compile.rsp'), '\uFEFF' + compilerArgs.join(' '), 'utf16le')
    await fs.writeFile(path.join(work, 'compile.cmd'), '@echo off\r\n' + (vcvars ? 'call "' + vcvars + '" >nul\r\nif errorlevel 1 exit /b 1\r\n' : '') + 'cl.exe @compile.rsp\r\nexit /b %errorlevel%\r\n')
    execFileSync(path.join(process.env.SystemRoot, 'System32/cmd.exe'), ['/d','/c','compile.cmd'], { cwd: work, stdio: 'inherit', windowsHide: true })
    const kitBin = path.join(pf86, 'Windows Kits/10/bin')
    const kitDirs = (await fs.readdir(kitBin)).filter(n => /^10\.\d+\.\d+\.\d+$/.test(n)).sort((a,b) => b.localeCompare(a, 'en', { numeric: true }))
    const signtool = (await Promise.all(kitDirs.map(async n => { const f = path.join(kitBin,n,'x64/signtool.exe'); return fs.access(f).then(() => f, () => '') }))).find(Boolean)
    if (!signtool) throw Error('构建 Windows 包需要 Windows SDK 签名验证工具。')
    // 固定散列的驱动含普通 EV 签名与 Microsoft Windows Hardware Compatibility Publisher 二次签名。
    execFileSync(signtool,['verify','/pa','/ds','1',driver],{stdio:'inherit', windowsHide:true})
    const csc = path.join(process.env.SystemRoot, 'Microsoft.NET/Framework64/v4.0.30319/csc.exe')
    const compile = (name, files, args = []) => execFileSync(csc, ['/nologo', '/platform:x64', '/target:exe','/optimize+', '/utf8output', '/out:' + path.join(work, name), ...args, ...files.map(f => path.join(source, f))], { stdio: 'inherit', windowsHide: true })
    compile('AppRoute.Network.exe', ['network/NetworkService.cs','network/EngineSession.cs'], ['/r:System.ServiceProcess.dll'])
    compile('AppRoute.NetworkClient.exe', ['ProcessRoutingPipe.cs'], ['/r:System.Management.dll'])
    const resources = [path.join(work, 'AppRoute.Network.exe'), path.join(work, 'AppRoute.Transport.dll'), path.join(wd, 'x64/WinDivert.dll'), driver]
    compile('AppRoute.NetworkSetup.exe', ['network/NetworkSetup.cs'], ['/r:System.ServiceProcess.dll', '/r:System.Management.dll',
      ...resources.map(file => '/resource:' + file + ',' + path.basename(file))])
    await fs.mkdir(output, { recursive: true })
    for (const f of ['AppRoute.NetworkSetup.exe', 'AppRoute.NetworkClient.exe']) await fs.copyFile(path.join(work, f), path.join(output, f))
    await fs.copyFile(path.join(vendor, 'LICENSE'), path.join(output, 'LICENSE-ProxyBridge.txt'))
    await fs.copyFile(path.join(wd, 'LICENSE'), path.join(output, 'LICENSE-WinDivert.txt'))
    execFileSync(path.join(output, 'AppRoute.NetworkSetup.exe'), ['verify'], { windowsHide: true })
  } finally {
    const base = await fs.realpath(cache)
    const actual = await fs.realpath(work)
    if (path.dirname(actual) !== base || !path.basename(actual).startsWith('build-')) throw Error('原生编译目录异常。')
    await fs.rm(actual, { recursive: true, force: true })
  }
}
