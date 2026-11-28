import fs from 'node:fs/promises'
import path from 'node:path'
import { ownerId, scriptHeader } from '../../core/managedRouting.ts'
import { parseConfig } from './clashPartyConfiguration.ts'
import { endpointFromConfig } from './mihomoEndpointInspector.ts'
import type { MihomoHttpEndpoint } from './mihomoRuntime.ts'
import { readOptional, writeIfUnchanged } from '../storage/localState.ts'

export interface ConfigurationSnapshot {
  appText: string
  profileText: string
  profileId: string
  registry: string | null
  script: string | null
  workDir: string
  workPath: string
  workText: string
  config: Record<string, any>
}

/**
 * FlClash 配置适配器：
 * - 只读解析 FlClash 生成的运行配置 config.yaml 与外部控制端口（仅回环 127.0.0.1，密钥不离开后台）
 * - 仅写入 AppRoute 专属命名空间的记录文件，绝不改写 FlClash 私有数据库或用户订阅
 */
export class FlClashConfiguration {
  readonly kind = 'flclash' as const
  readonly root: string
  readonly scriptPath: string
  readonly registryPath: string
  private parsedWork?: { text: string; config: Record<string, any> }

  constructor(root: string) {
    this.root = root
    this.scriptPath = path.join(root, `${ownerId}.js`)
    this.registryPath = path.join(root, `${ownerId}.registry.json`)
  }

  private endpointFromPreferences(prefsText: string | null): MihomoHttpEndpoint | undefined {
    if (!prefsText) return undefined
    try {
      const parsed = JSON.parse(prefsText)
      const cfg = typeof parsed['flutter.config'] === 'string' ? JSON.parse(parsed['flutter.config']) : parsed['flutter.config']
      const patch = cfg?.patchClashConfig
      const controller = patch?.['external-controller']
      const match = typeof controller === 'string' && /^(?:127\.0\.0\.1|localhost|0\.0\.0\.0):(\d{1,5})$/.exec(controller.trim())
      if (match) {
        const port = Number(match[1])
        if (Number.isInteger(port) && port >= 1 && port <= 65535) {
          return { host: '127.0.0.1', port, secret: typeof patch?.secret === 'string' ? patch.secret : undefined }
        }
      }
    } catch { /* 回退到 config.yaml 读取。 */ }
    return undefined
  }

  async readEndpoint(): Promise<MihomoHttpEndpoint> {
    const prefsText = await readOptional(path.join(this.root, 'shared_preferences.json'))
    const fromPrefs = this.endpointFromPreferences(prefsText)
    if (fromPrefs) return fromPrefs
    const text = await fs.readFile(path.join(this.root, 'config.yaml'), 'utf8')
    const endpoint = endpointFromConfig(text)
    return { host: '127.0.0.1', port: endpoint.port, secret: endpoint.secret }
  }

  async snapshot(): Promise<ConfigurationSnapshot> {
    const workPath = path.join(this.root, 'config.yaml')
    const [workText, prefsText, registry, script] = await Promise.all([
      fs.readFile(workPath, 'utf8'),
      readOptional(path.join(this.root, 'shared_preferences.json')),
      readOptional(this.registryPath),
      readOptional(this.scriptPath),
    ])
    if (script !== null && !script.startsWith(scriptHeader)) {
      throw new Error('AppRoute 覆写文件名已被占用，已停止覆盖。')
    }
    if (this.parsedWork?.text !== workText) {
      this.parsedWork = { text: workText, config: parseConfig(workText) }
    }
    let profileId = 'flclash-active'
    if (prefsText) {
      try {
        const parsed = JSON.parse(prefsText)
        const cfg = typeof parsed['flutter.config'] === 'string' ? JSON.parse(parsed['flutter.config']) : parsed['flutter.config']
        if (cfg?.currentProfileId !== undefined && cfg?.currentProfileId !== null) profileId = String(cfg.currentProfileId)
      } catch { /* 无法解析偏好时保留默认标识。 */ }
    }
    const config = structuredClone(this.parsedWork.config)
    const endpoint = this.endpointFromPreferences(prefsText)
    // FlClash 在内存中通过 patchClashConfig 启用外部控制时，config.yaml 里 external-controller 可能为空；
    // 重载内核时保留活动控制端口与密钥，避免重载后断开外部控制接口。
    if (endpoint && !config['external-controller']) {
      config['external-controller'] = `${endpoint.host}:${endpoint.port}`
      if (endpoint.secret && !config.secret) config.secret = endpoint.secret
    }
    return {
      appText: prefsText ?? '',
      profileText: profileId,
      profileId,
      registry,
      script,
      workDir: this.root,
      workPath,
      workText,
      config,
    }
  }

  async register(snapshot: ConfigurationSnapshot): Promise<void> {
    const next = JSON.stringify({ owner: ownerId, client: 'flclash', profileId: snapshot.profileId, updatedAt: Date.now() }, null, 2) + '\n'
    await writeIfUnchanged(this.registryPath, snapshot.registry, next)
  }

  async assertSnapshot(snapshot: ConfigurationSnapshot): Promise<void> {
    const latest = await this.snapshot()
    for (const key of ['workText', 'script', 'registry'] as const) {
      if (latest[key] !== snapshot[key]) {
        throw new Error('FlClash 配置发生变化，请刷新后重新应用。')
      }
    }
  }
}

export function validateFlClashCandidate(yamlText: string): void {
  const parsed = parseConfig(yamlText)
  if (parsed.mode !== 'rule') throw new Error('FlClash 候选配置必须保持规则模式。')
  if (!Array.isArray(parsed.rules)) throw new Error('FlClash 候选配置缺少有效规则列表。')
}
