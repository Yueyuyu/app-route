import { macApplicationBundle, processBasename } from './applicationIdentity.ts'

const protectedNames = ['codex', 'codex desktop', 'chatgpt', 'node', 'approute', 'neptune', 'flclash', 'flclashcore', 'approute.network', 'approute.networkclient', 'approute.networksetup', 'proxybridge', 'proxybridgesvc', 'neptunecore', 'clash party',
  'clash for windows', 'clash for windows service', 'clash-verge', 'clash-verge-service', 'clash-verge-rev', 'verge-mihomo', 'clash-meta', 'mihomo', 'mihomo-alpha', 'mihomo-smart', 'powershell', 'pwsh']
export const protectedProcesses = new Set([...protectedNames, ...protectedNames.map(name => name + '.exe'), 'sh', 'bash', 'zsh'])
const protectedFolders = new Set(['flclash', 'neptune', 'clash verge', 'clash verge rev', 'clash for windows', 'clash party', 'mihomo party'])
export function protectedProcessPath(value: string): boolean {
  const normalized = value.replaceAll('\\', '/').toLowerCase()
  const parts = normalized.split('/')
  const bundle = macApplicationBundle(value)
  return protectedProcesses.has(processBasename(normalized)) || normalized.includes('/openai/codex/') ||
    parts.some(part => /^openai\.codex(?:primaryruntime)?_[\w.-]+$/.test(part) || protectedFolders.has(part)) ||
    Boolean(bundle && /^(approute|chatgpt|codex|flclash|clash party|clash verge(?: rev)?|clash for windows|neptune)\.app$/.test(processBasename(bundle).toLowerCase()))
}
