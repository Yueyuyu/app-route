import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import http from 'node:http'
import os from 'node:os'
import path from 'node:path'
import YAML from 'yaml'
import { FlClashConfiguration, validateFlClashCandidate } from '../src/main/adapters/flClashConfiguration.ts'
import { MihomoRuntime } from '../src/main/adapters/mihomoRuntime.ts'
import { RoutingService } from '../src/main/services/routingService.ts'
import { routingPresentation } from '../src/core/applicationInventory.ts'

test('FlClash 适配器支持 Bearer 鉴权 HTTP 控制接口、实时热重载分流与安全恢复', async t => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'approute-flclash-'))
  t.after(() => fs.rm(root, { recursive: true, force: true }))
  const flDir = path.join(root, 'flclash')
  const dataDir = path.join(root, 'data')
  await fs.mkdir(flDir, { recursive: true })

  const secret = 'flclash-test-secret-token'
  let currentYaml = YAML.stringify({
    mode: 'rule',
    'mixed-port': 7890,
    'find-process-mode': 'strict',
    'external-controller': '127.0.0.1:0',
    secret,
    proxies: [{ name: 'JP-01', type: 'trojan' }, { name: 'US-AI', type: 'trojan' }],
    'proxy-groups': [
      { name: '🚀 节点选择', type: 'select', proxies: ['JP-01', 'US-AI'] },
      { name: 'AI 专用', type: 'select', proxies: ['US-AI'] },
    ],
    rules: ['MATCH,🚀 节点选择'],
  })

  const parseRules = (yamlText: string) => {
    const parsed = YAML.parse(yamlText)
    return (parsed.rules ?? []).map((line: string) => {
      const parts = line.split(',')
      const type = parts.shift()!
      const proxy = parts.pop()!
      return { type, payload: parts.join(','), proxy }
    })
  }

  let activeRules = parseRules(currentYaml)
  const server = http.createServer((req, res) => {
    if (req.headers.authorization !== `Bearer ${secret}`) {
      res.statusCode = 401
      res.end(JSON.stringify({ message: 'Unauthorized' }))
      return
    }
    const url = req.url ?? '/'
    if (req.method === 'GET' && url === '/version') return res.end(JSON.stringify({ meta: true, version: 'v1.19.16' }))
    if (req.method === 'GET' && url === '/configs') return res.end(JSON.stringify({ mode: 'rule', 'mixed-port': 7890, 'find-process-mode': 'strict', tun: { enable: false } }))
    if (req.method === 'GET' && url === '/proxies') return res.end(JSON.stringify({
      proxies: {
        '🚀 节点选择': { name: '🚀 节点选择', type: 'Selector', all: ['JP-01', 'US-AI'], now: 'JP-01', udp: true },
        'AI 专用': { name: 'AI 专用', type: 'Selector', all: ['US-AI'], now: 'US-AI', udp: true },
        'JP-01': { name: 'JP-01', type: 'Trojan', alive: true },
        'US-AI': { name: 'US-AI', type: 'Trojan', alive: true },
        DIRECT: { name: 'DIRECT', type: 'Direct' },
      },
    }))
    if (req.method === 'GET' && url === '/rules') return res.end(JSON.stringify({ rules: activeRules }))
    if (req.method === 'GET' && url === '/connections') return res.end(JSON.stringify({ connections: [] }))
    if (req.method === 'GET' && url.includes('/delay')) return res.end(JSON.stringify({ delay: 42 }))
    if (req.method === 'PUT' && url.startsWith('/configs')) {
      const chunks: Buffer[] = []
      req.on('data', c => chunks.push(c))
      req.on('end', () => {
        const body = JSON.parse(Buffer.concat(chunks).toString('utf8'))
        validateFlClashCandidate(body.payload)
        currentYaml = body.payload
        activeRules = parseRules(currentYaml)
        res.statusCode = 204
        res.end()
      })
      return
    }
    res.statusCode = 404
    res.end('{}')
  })
  await new Promise<void>(resolve => server.listen(0, '127.0.0.1', resolve))
  t.after(() => server.close())
  const port = (server.address() as { port: number }).port

  await fs.writeFile(path.join(flDir, 'config.yaml'), currentYaml.replace('127.0.0.1:0', `127.0.0.1:${port}`))
  await fs.writeFile(path.join(flDir, 'shared_preferences.json'), JSON.stringify({ 'flutter.config': JSON.stringify({ currentProfileId: 12345 }) }))

  const flConfig = new FlClashConfiguration(flDir)
  const endpoint = await flConfig.readEndpoint()
  assert.equal(endpoint.port, port)
  assert.equal(endpoint.secret, secret)

  const service = new RoutingService({
    root: dataDir,
    flClashRoot: flDir,
    adapterKind: 'flclash',
    runtime: async () => new MihomoRuntime(endpoint),
    guardian: async () => {},
    installKit: async () => {},
    resolveFamily: async app => ({ ...app, processPaths: [app.path!] }),
    probe: async () => true,
  })

  const initial = await service.status()
  assert.equal(initial.connected, true)
  assert.equal(initial.version, 'v1.19.16')
  assert.equal(initial.groupChoices?.length, 2)

  // 应用专属代理组规则到 FlClash 内核
  const applied = await service.applyAutomatically({
    revision: initial.revision,
    target: 'AI 专用',
    applications: [{ id: 'cursor', name: 'Cursor', path: 'C:\\Apps\\Cursor\\Cursor.exe', processes: ['Cursor.exe'], mode: 'proxy', source: 'scan', category: '开发工具' }],
  })
  assert.equal(applied.outcome, 'applied')
  assert.equal(applied.status.rulesLoaded, true)
  assert.equal(activeRules[0].type, 'PROCESS-PATH')
  assert.equal(activeRules[0].proxy, 'AI 专用')

  // 一键恢复清空 AppRoute 专属规则
  const recovered = await service.recoverAll()
  assert.equal(recovered.restored, true)
  assert.equal(activeRules.length, 1)
  assert.equal(activeRules[0].type, 'MATCH')
})

test('FlClash 一键同步已保存规则并保留 shared_preferences 外部控制端口与密钥', async t => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'approute-flclash-sync-'))
  t.after(() => fs.rm(root, { recursive: true, force: true }))
  const flDir = path.join(root, 'flclash')
  const dataDir = path.join(root, 'data')
  await fs.mkdir(flDir, { recursive: true })

  const secret = 'prefs-secret-token'
  let reloadedPayload = ''
  const baseYaml = YAML.stringify({
    mode: 'rule',
    'mixed-port': 7890,
    'find-process-mode': 'strict',
    'external-controller': '',
    proxies: [{ name: 'SG-01', type: 'trojan' }],
    'proxy-groups': [{ name: '🚀 节点选择', type: 'select', proxies: ['SG-01'] }],
    rules: ['MATCH,🚀 节点选择'],
  })

  const parseRules = (yamlText: string) => (YAML.parse(yamlText).rules ?? []).map((line: string) => {
    const parts = line.split(',')
    return { type: parts.shift()!, proxy: parts.pop()!, payload: parts.join(',') }
  })
  let activeRules = parseRules(baseYaml)

  const server = http.createServer((req, res) => {
    if (req.headers.authorization !== `Bearer ${secret}`) { res.statusCode = 401; return res.end('{}') }
    const url = req.url ?? '/'
    if (req.method === 'GET' && url === '/version') return res.end(JSON.stringify({ meta: true, version: 'v1.19.34' }))
    if (req.method === 'GET' && url === '/configs') return res.end(JSON.stringify({ mode: 'rule', 'mixed-port': 7890, 'find-process-mode': 'strict', tun: { enable: false } }))
    if (req.method === 'GET' && url === '/proxies') return res.end(JSON.stringify({
      proxies: {
        '🚀 节点选择': { name: '🚀 节点选择', type: 'Selector', all: ['SG-01'], now: 'SG-01', udp: true },
        'SG-01': { name: 'SG-01', type: 'Trojan', alive: true },
        DIRECT: { name: 'DIRECT', type: 'Direct' },
      },
    }))
    if (req.method === 'GET' && url === '/rules') return res.end(JSON.stringify({ rules: activeRules }))
    if (req.method === 'GET' && url === '/connections') return res.end(JSON.stringify({ connections: [] }))
    if (req.method === 'PUT' && url.startsWith('/configs')) {
      const chunks: Buffer[] = []
      req.on('data', c => chunks.push(c))
      req.on('end', () => {
        const body = JSON.parse(Buffer.concat(chunks).toString('utf8'))
        reloadedPayload = body.payload
        activeRules = parseRules(body.payload)
        res.statusCode = 204
        res.end()
      })
      return
    }
    res.statusCode = 404
    res.end('{}')
  })
  await new Promise<void>(resolve => server.listen(0, '127.0.0.1', resolve))
  t.after(() => server.close())
  const port = (server.address() as { port: number }).port

  await fs.writeFile(path.join(flDir, 'config.yaml'), baseYaml)
  await fs.writeFile(path.join(flDir, 'shared_preferences.json'), JSON.stringify({
    'flutter.config': JSON.stringify({
      currentProfileId: 99,
      patchClashConfig: { 'external-controller': `127.0.0.1:${port}`, secret },
    }),
  }))

  const flConfig = new FlClashConfiguration(flDir)
  const endpoint = await flConfig.readEndpoint()
  const service = new RoutingService({
    root: dataDir,
    flClashRoot: flDir,
    adapterKind: 'flclash',
    runtime: async () => new MihomoRuntime(endpoint),
    guardian: async () => {},
    installKit: async () => {},
    probe: async () => true,
  })
  await service.save({
    version: 1,
    revision: 'saved-rev',
    proxyGroup: '🚀 节点选择',
    proxyStrategy: { mode: 'existing', group: '🚀 节点选择' },
    managed: [
      { id: 'c:\\windows\\system32\\control.exe', name: 'Administrative Tools', processes: ['control.exe'], processPaths: ['C:\\Windows\\System32\\control.exe'], mode: 'direct' },
      { id: 'c:\\apps\\zyfun.exe', name: 'zyfun', processes: ['zyfun.exe'], processPaths: ['C:\\Apps\\zyfun.exe'], mode: 'proxy', target: '🚀 节点选择' },
    ],
  })

  const before = await service.status()
  assert.equal(before.connected, true)
  assert.equal(before.rulesLoaded, false)
  const pres = routingPresentation({ id: 'c:\\apps\\zyfun.exe', name: 'zyfun', processes: ['zyfun.exe'], mode: 'proxy', source: 'scan', category: '其他' }, {
    ...before,
    activeClient: { id: 'flclash', name: 'FlClash', installed: true, running: true, apiReachable: true, routingSupport: 'full', note: '' },
  })
  assert.equal(pres.label, '待同步规则')
  assert.equal(pres.color, 'warning')

  const synced = await service.syncSavedRules({ revision: before.revision })
  assert.equal(synced.outcome, 'applied')
  assert.equal(synced.status.rulesLoaded, true)
  assert.equal(activeRules.length, 3)
  const reloadedConfig = YAML.parse(reloadedPayload)
  assert.equal(reloadedConfig['external-controller'], `127.0.0.1:${port}`)
  assert.equal(reloadedConfig.secret, secret)
})
