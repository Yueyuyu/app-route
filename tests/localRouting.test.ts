import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import http from 'node:http'
import net from 'node:net'
import tls from 'node:tls'
import { execFileSync } from 'node:child_process'
import os from 'node:os'
import path from 'node:path'
import { once } from 'node:events'
import test, { type TestContext } from 'node:test'
import { LocalRoutingService } from '../src/main/services/localRoutingService.ts'
import { localRoutingAction } from '../src/main/services/localRoutingActions.ts'
import { listenForApplication } from '../src/main/services/applicationProxy.ts'
import { RoutingService } from '../src/main/services/routingService.ts'
import { diagnoseApplication, diagnosisFingerprint } from '../src/core/applicationDiagnosis.ts'
import { routingPresentation } from '../src/core/applicationInventory.ts'
import type { Application } from '../src/shared/application.ts'

const player: Application = { id: 'music', name: 'Music', mode: 'direct', source: 'manual', path: 'C:\\Apps\\Music\\Music.exe', processes: ['Music.exe'], category: '' }
async function listen(server: net.Server) {
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  return (server.address() as net.AddressInfo).port
}
function get(port: number, url = 'http://media.example.test/play') {
  return new Promise<{ code: number; body: string }>((resolve, reject) => {
    const req = http.get({ host: '127.0.0.1', port, path: url, agent: false }, response => {
      let body = ''; response.on('data', chunk => { body += chunk }); response.once('end', () => resolve({ code: response.statusCode!, body }))
    })
    req.setTimeout(3000, () => req.destroy(Error('timeout'))); req.on('error', reject)
  })
}
async function fixture(t: TestContext) {
  const base = await fs.mkdtemp(path.join(os.tmpdir(), 'app-local-'))
  const root = path.join(base, 'AppRoute')
  await fs.mkdir(root)
  const direct = http.createServer((_req, res) => res.end('direct'))
  const directPort = await listen(direct)
  // 测试目标域名固定映射到隔离的回环服务，不依赖互联网、DNS 或真实代理。
  const listener: typeof listenForApplication = (port, choice, seen) => listenForApplication(port, choice, seen, () => net.connect(directPort, '127.0.0.1'))
  const service = new LocalRoutingService(root, listener, undefined, async () => [])
  t.after(async () => { service.close(); direct.close(); await fs.rm(base, { recursive: true, force: true }) })
  return { root, service, listener }
}
test('网络自检通过真实上游握手区分未发现、拒绝连接与可用，探测不计作应用流量', async t => {
  const { service } = await fixture(t)
  const direct = await service.applyAutomatically({ revision: 'initial', applications: [player] })
  assert.equal((await service.diagnose()).length, 1)
  const proxy = await service.applyAutomatically({ revision: direct.status.revision, applications: [{ ...player, mode: 'proxy' }] })
  assert.equal((await service.diagnose()).find(check => check.name === '上游连接测试')?.ok, false)
  // 仅在本测试进程信任现场生成的证书，证书和私钥随临时目录删除。
  const temporary = await fs.mkdtemp(path.join(os.tmpdir(), 'route-tls-'))
  t.after(() => fs.rm(temporary, { recursive: true, force: true }))
  const openssl = process.platform === 'win32'
    ? path.resolve(execFileSync('git', ['--exec-path'], { encoding: 'utf8' }).trim(), '../../../usr/bin/openssl.exe') : 'openssl'
  await fs.writeFile(path.join(temporary, 'tls.cnf'), '[req]\ndistinguished_name=dn\nx509_extensions=ext\nprompt=no\n[dn]\nCN=github.com\n[ext]\nsubjectAltName=DNS:github.com\nbasicConstraints=CA:TRUE\n')
  execFileSync(openssl, ['req','-new','-x509','-newkey','rsa:2048','-nodes','-days','1','-config','tls.cnf','-keyout','key.pem','-out','cert.pem'], { cwd: temporary, windowsHide: true, stdio: 'ignore' })
  const cert = await fs.readFile(path.join(temporary, 'cert.pem'), 'utf8')
  const roots = tls.getCACertificates('default')
  tls.setDefaultCACertificates([...roots, cert])
  t.after(() => tls.setDefaultCACertificates(roots))
  const origin = tls.createServer({ cert, key: await fs.readFile(path.join(temporary, 'key.pem')) }, peer => peer.end())
  const originPort = await listen(origin)
  t.after(() => { origin.close() })
  let reply: 'refuse' | 'empty' | 'forward' = 'refuse'
  const targets: string[] = []
  const upstream = http.createServer()
  upstream.on('connect', (req, socket, head) => {
    targets.push(req.url!)
    if (reply === 'refuse') { socket.end('HTTP/1.1 503 Unavailable\r\n\r\n'); return }
    if (reply === 'empty') { socket.end('HTTP/1.1 200 OK\r\n\r\n'); return }
    const peer = net.connect(originPort, '127.0.0.1', () => {
      socket.write('HTTP/1.1 200 OK\r\n\r\n')
      if (head.length) peer.write(head)
      socket.pipe(peer); peer.pipe(socket)
    })
    peer.on('error', () => socket.destroy()); socket.on('error', () => peer.destroy())
    socket.once('close', () => peer.destroy())
  })
  const port = await listen(upstream)
  t.after(() => { upstream.close() })
  await service.setUpstream({ revision: proxy.status.revision, mode: 'manual', port })
  assert.equal((await service.diagnose()).at(-1)?.ok, false)
  reply = 'empty'
  assert.equal((await service.diagnose()).at(-1)?.ok, false, 'accepting CONNECT without a TLS peer is not connectivity')
  reply = 'forward'
  assert.equal((await service.diagnose()).at(-1)?.ok, true)
  assert.deepEqual(targets, Array(3).fill('github.com:443'))
  assert.equal((await service.status()).localRouting?.entries[0].lastForwardedAt, undefined)
})
test('同一个应用入口实际转发直连 HTTP、固定上游 HTTP/CONNECT；上游停机不直连', async t => {
  const { service, root, listener } = await fixture(t)
  const calls: string[] = []
  const upstream = http.createServer((_req, res) => { calls.push('unexpected control/request'); res.writeHead(405).end() })
  const origin = http.createServer((_req, res) => res.end('upstream'))
  const originPort = await listen(origin)
  upstream.on('connect', (req, stream, head) => {
    calls.push(req.method + ' ' + req.url)
    const upstreamPeer = net.connect(originPort, '127.0.0.1', () => {
      stream.write('HTTP/1.1 200 OK\r\n\r\n'); if (head.length) upstreamPeer.write(head)
      stream.pipe(upstreamPeer); upstreamPeer.pipe(stream)
    })
    upstreamPeer.on('error', () => stream.destroy()); stream.on('error', () => upstreamPeer.destroy())
    stream.once('close', () => upstreamPeer.destroy()); upstreamPeer.once('close', () => stream.destroy())
  })
  const port = await listen(upstream)
  t.after(() => { upstream.close(); origin.close() })
  const initial = await service.status()
  assert.equal(initial.managed.length, 0)
  const waiting = await service.applyAutomatically({ revision: initial.revision, applications: [{ ...player, mode: 'proxy' }] })
  assert.equal(routingPresentation({ ...player, mode: 'proxy' }, waiting.status).label, '等待代理客户端')
  assert.equal((await get(waiting.status.localRouting!.entries[0].port)).code, 502)
  const saved = await service.applyAutomatically({ revision: waiting.status.revision, applications: [player] })
  const entry = saved.status.localRouting!.entries[0]
  assert.equal(routingPresentation(player, saved.status).label, '尚无转发记录')
  const before = diagnoseApplication(player, saved.status, [])
  assert.equal(before.checks.find(check => check.name === '应用专用入口')?.state, 'pass')
  assert.equal(before.checks.find(check => check.name === '连接观察')?.state, 'wait')
  assert.deepEqual(await get(entry.port), { code: 200, body: 'direct' })
  const forwarded = await service.status()
  assert.notEqual(before.fingerprint, diagnosisFingerprint(forwarded, player.id))
  assert.equal(diagnoseApplication(player, forwarded).checks.find(check => check.name === '连接观察')?.state, 'pass')
  assert.equal(routingPresentation(player, await service.status()).label, '入口已转发')
  assert.equal((await get(entry.port, 'http://127.0.0.1:1/configs')).code, 400)
  const fixed = await service.setUpstream({ revision: saved.status.revision, port })
  await assert.rejects(service.setUpstream({ revision: fixed.revision, port: entry.port }), /自己/)
  const via = await service.applyAutomatically({ revision: fixed.revision, applications: [{ ...player, mode: 'proxy' }] })
  assert.equal(via.status.localRouting!.entries[0].port, entry.port)
  assert.equal(via.status.localRouting!.entries[0].lastForwardedAt, undefined)
  const emptyTunnel = http.request({ host: '127.0.0.1', port: entry.port, method: 'CONNECT', path: 'silent.example.test:443', agent: false })
  emptyTunnel.end()
  const [established, idle] = await once(emptyTunnel, 'connect')
  assert.equal(established.statusCode, 200)
  assert.equal((await service.status()).localRouting!.entries[0].lastForwardedAt, undefined)
  idle.destroy()
  assert.deepEqual(await get(entry.port), { code: 200, body: 'upstream' })
  const tunnel = http.request({ host: '127.0.0.1', port: entry.port, method: 'CONNECT', path: 'media.example.test:443', agent: false })
  tunnel.end()
  const [reply, socket] = await once(tunnel, 'connect')
  assert.equal(reply.statusCode, 200)
  socket.write('GET /inside HTTP/1.1\r\nHost: media.example.test\r\nConnection: close\r\n\r\n')
  let content = ''; for await (const chunk of socket) content += chunk.toString()
  assert.match(content, /upstream$/)
  assert.deepEqual(calls, ['CONNECT silent.example.test:443', 'CONNECT media.example.test:80', 'CONNECT media.example.test:443'])
  const exceptions = await service.setDomainExceptions({ applicationId: player.id, revision: via.status.revision,
    exceptions: [{ kind: 'suffix', domain: 'example.test', mode: 'direct' }, { kind: 'exact', domain: 'media.example.test', mode: 'proxy' }] })
  assert.deepEqual(await get(entry.port, 'http://cdn.example.test/'), { code: 200, body: 'direct' })
  assert.deepEqual(await get(entry.port), { code: 200, body: 'upstream' })
  assert.equal(exceptions.status.managed[0].domainExceptions?.length, 2)
  await new Promise<void>(resolve => upstream.close(() => resolve()))
  assert.equal((await get(entry.port)).code, 502)
  service.close()
  const restarted = new LocalRoutingService(root, listener, undefined, async () => [])
  t.after(() => restarted.close())
  assert.equal((await restarted.status()).localRouting!.entries[0].port, entry.port)
  assert.equal((await get(entry.port)).code, 502)
  await restarted.recoverAll()
  await assert.rejects(get(entry.port))
})

test('第三方客户端为固定上游：启动、旧事务、同步、导入式请求、恢复均不得写客户端', async t => {
  const { root, service } = await fixture(t)
  const legacy = JSON.stringify({ pendingId: 'old-trial', managed: [player] })
  await fs.writeFile(path.join(root, 'state.json'), legacy)
  const external = path.join(root, '..', 'untouched-client')
  await fs.mkdir(external); await fs.writeFile(path.join(external, 'config.yaml'), 'original\n')
  const old = new RoutingService({ root, partyRoot: external, flClashRoot: external })
  await assert.rejects(old.resolveAdapter(), /停用/)
  await assert.rejects(old.recoverAll(), /停用/)
  await old.reconcileInterrupted()
  for (const action of ['sync-saved', 'proxy-group', 'proxy-strategy', 'confirm', 'rollback', 'repair-records', 'apply']) {
    assert.throws(() => localRoutingAction(service, action, {}), /上游/)
  }
  assert.equal((await service.status()).localRouting!.legacyCount, 1)
  await assert.rejects(service.applyAutomatically({ revision: 'initial', applications: [player], proxyStrategy: { mode: 'existing', group: 'GLOBAL' } }), /上游/)
  await service.recoverAll()
  assert.equal(await fs.readFile(path.join(root, 'state.json'), 'utf8'), legacy)
  assert.deepEqual(await fs.readdir(external), ['config.yaml'])
  assert.equal(await fs.readFile(path.join(external, 'config.yaml'), 'utf8'), 'original\n')
})

test('Codex 包内辅助程序、Neptune 与 FlClash 受保护；批量失败不发布半成品', async t => {
  const { service } = await fixture(t)
  for (const file of ['C:\\Program Files\\WindowsApps\\OpenAI.Codex_1.2.3_x64__test\\app\\helper.exe', 'C:\\Apps\\Neptune\\worker.exe', 'C:\\Apps\\FlClash\\FlClashCore.exe']) {
    await assert.rejects(service.applyAutomatically({ revision: 'initial', applications: [player, { ...player, id: 'protected', path: file }] }), /保护/)
    assert.equal((await service.status()).managed.length, 0)
    assert.equal((await service.status()).revision, 'initial')
  }
  const first = await service.applyAutomatically({ revision: 'initial', applications: [player] })
  await assert.rejects(service.setUpstream({ revision: 'initial', port: 2080 }), /刷新/)
  assert.equal((await service.status()).revision, first.status.revision)
  const occupied = http.createServer()
  service.close()
  occupied.listen(first.status.localRouting!.entries[0].port, '127.0.0.1'); await once(occupied, 'listening')
  t.after(() => occupied.close())
  const again = new LocalRoutingService(service.root); t.after(() => again.close())
  const offline = await again.status()
  assert.equal(offline.localRouting!.entries[0].listening, false)
  assert.equal(routingPresentation(player, offline).color, 'error')
  await assert.rejects(again.applyAutomatically({ revision: offline.revision, applications: [player] }), /端口/)
})

test('旧恢复工具不能冒充已就绪，只有校验成功才允许创建入口', async t => {
  const { root, listener } = await fixture(t)
  let available = false
  const desk = new LocalRoutingService(root, listener, async () => { if (!available) throw Error('busy') })
  t.after(() => desk.close())
  await fs.mkdir(path.dirname(desk.recoveryPath))
  await fs.writeFile(desk.recoveryPath, 'obsolete launcher')
  assert.equal((await desk.status()).recoveryReady, false)
  await assert.rejects(desk.applyAutomatically({ revision: 'initial', applications: [player] }), /恢复工具/)
  assert.equal((await desk.status()).managed.length, 0)
  available = true
  const result = await desk.applyAutomatically({ revision: 'initial', applications: [player] })
  assert.equal(result.status.recoveryReady, true)
  await fs.writeFile(desk.statePath, '{broken')
  assert.equal((await desk.status()).dataIssue, true)
  await desk.recoverAll()
  const after = await desk.status()
  assert.equal(after.dataIssue, false)
  assert.equal(after.managed.length, 0)
  const backup = (await fs.readdir(root)).find(name => name.startsWith('damaged-local-routing-'))
  assert.equal(await fs.readFile(path.join(root, backup!), 'utf8'), '{broken')
})
