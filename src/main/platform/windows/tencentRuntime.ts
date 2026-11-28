import fs from 'node:fs/promises'
import path from 'node:path'
import { execFile } from 'node:child_process'
import { promisify } from 'node:util'
import { validProcessPath } from '../../../core/processFamily.ts'

const shell = promisify(execFile)
const publisher = 'Tencent Technology (Shenzhen) Company Limited'
const signatures = new Map<string, { stamp: string; until: number; valid: Promise<boolean> }>()

async function isSignedByTencent(file: string): Promise<boolean> {
  try {
    const stat = await fs.stat(file)
    if (!stat.isFile() || path.win32.normalize(await fs.realpath(file)).toLowerCase() !== path.win32.normalize(file).toLowerCase()) return false
    const key = file.toLowerCase()
    const stamp = [stat.ino, stat.size, stat.mtimeMs, stat.ctimeMs].join('/')
    const cached = signatures.get(key)
    if (cached?.stamp === stamp && cached.until > Date.now()) return cached.valid
    // Windows PowerShell 可能继承 pwsh 的模块路径；显式加载系统自带的签名模块。
    const command = "$ErrorActionPreference='Stop'; Import-Module (Join-Path $PSHOME 'Modules/Microsoft.PowerShell.Security/Microsoft.PowerShell.Security.psd1'); $s = Get-AuthenticodeSignature -LiteralPath $env:APPROUTE_SIGNER_PATH -ErrorAction Stop; if ($s.Status -eq 'Valid') { $s.SignerCertificate.GetNameInfo('SimpleName',$false) }"
    const valid = shell('powershell.exe', ['-NoProfile', '-NonInteractive', '-Command', command], {
      windowsHide: true, timeout: 6000, env: { ...process.env, APPROUTE_SIGNER_PATH: file },
    }).then(({ stdout }) => stdout.trim() === publisher, () => false)
    if (signatures.size >= 64) signatures.clear()
    signatures.set(key, { stamp, until: Date.now() + 60_000, valid })
    return valid
  } catch { return false }
}

/** 两款程序各有自己的 WeChatAppEx.exe。这里只有数字签名和产品目录通过的候选；实际父子关系由进程树复核。 */
export async function trustedTencentRuntimes(primary: string, files: string[], roaming = process.env.APPDATA, signed = isSignedByTencent): Promise<string[]> {
  if (!roaming || !path.win32.isAbsolute(roaming)) return []
  const name = path.win32.basename(primary).toLowerCase()
  const pattern = name === 'qqmusic.exe' ? /^tencent\\qqmusic\\wmpf\\\d+(?:\.\d+){2,3}\\runtime\\wechatappex\.exe$/i
    : name === 'weixin.exe' || name === 'wechat.exe' ? /^tencent\\xwechat\\xplugin\\plugins\\radiumwmpf\\wechatappex\.exe$/i : undefined
  if (!pattern) return []
  const paths = new Map<string, string>()
  for (const file of files) {
    if (validProcessPath(file) && pattern.test(path.win32.relative(roaming, file))) paths.set(file.toLowerCase(), file)
  }
  if (!paths.size || !await signed(primary)) return []
  const candidates = [...paths.values()]
  const accepted = await Promise.all(candidates.map(signed))
  return candidates.filter((_, index) => accepted[index])
}
