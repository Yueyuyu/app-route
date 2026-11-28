import assert from 'node:assert/strict'
import http from 'node:http'
import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { once } from 'node:events'
import { test, type TestContext } from 'node:test'
import { findUpstreams, identifyProxyProcess, macProxyPorts, parseClientPorts, selectUpstream, windowsProxyPorts, type UpstreamCandidate } from '../src/main/platform/upstreamPorts.ts'
import { macListeners, windowsListeners, registeredProxyOwner } from '../src/main/platform/upstreamDiscovery.ts'
import { LocalRoutingService } from '../src/main/services/localRoutingService.ts'
import { routingPresentation } from '../src/core/applicationInventory.ts'
import type { Application } from '../src/shared/application.ts'

test('只采信本机 HTTP 代理设置和真实监听进程，排除旧配置、SOCKS、控制端口与远端', () => {
  assert.deepEqual(windowsProxyPorts('http=127.0.0.1:9001;https=localhost:9001;socks=localhost:9002'), [9001])
  assert.deepEqual(windowsProxyPorts('http=other.host:9001;socks=localhost:9001;https=socks5://localhost:9001'), [])
  assert.deepEqual(macProxyPorts('  HTTPEnable : 1\n  HTTPPort : 9001\n  HTTPProxy : localhost\n  HTTPSEnable : 0\n  HTTPSPort : 9003\n  HTTPSProxy : localhost'), [9001])
  assert.deepEqual(windowsListeners('TCP 0.0.0.0:9001 0.0.0.0:0 LISTENING 12\nTCP 127.0.0.1:9002 10.0.0.4:443 ESTABLISHED 20\nTCP 10.0.0.5:9004 0.0.0.0:0 LISTENING 9'), [{ port: 9001, pid: 12 }])
  assert.deepEqual(macListeners('p13\nn*:9002\np14\nn127.0.0.1:9001\np15\nn[::1]:9003', '13 /Applications/FlClash.app/Contents/MacOS/FlClashCore\n14 /Applications/Mihomo Party.app/Contents/MacOS/mihomo\n15 /bin/other'), [
    { port: 9002, pid: 13, client: 'flclash' }, { port: 9001, pid: 14, client: 'clash-party' },
  ])
  assert.equal(identifyProxyProcess('node', 'C:\\Apps\\FlClash\\node.exe'), undefined)
  assert.equal(identifyProxyProcess('mihomo-windows-amd64-v3', 'C:\\Roaming\\mihomo-party\\bin\\x'), 'clash-party')
  assert.equal(identifyProxyProcess('verge-mihomo.exe'), 'clash-verge-rev')
  assert.equal(identifyProxyProcess('clash-win64.exe'), 'clash-for-windows')
  const ports = parseClientPorts("\uFEFFmixed-port: '9001' # local\nport: 9003\nnested:\n  port: 666\nsocks-port: 9002\nexternal-controller: 127.0.0.1:9000\n")
  assert.deepEqual(ports, { http: [9001, 9003], excluded: [9002, 9000] })
  assert.deepEqual(parseClientPorts('port: 9001\nport: 9999\n  port: 6600').http, [])
  const owned = [9000, 9001, 9002, 9003, 666].map(port => ({ port, pid: 77, client: 'flclash' as const }))
  const detected = findUpstreams(owned, [9000, 9002, 666], { flclash: ports, 'clash-party': ports })
  assert.deepEqual(detected.map(item => item.port), [9001, 9003])
  assert.equal(selectUpstream(detected, 'auto').port, 9001)
  assert.deepEqual(selectUpstream(detected, 'auto').candidates, ['flclash'])
  assert.equal(selectUpstream(detected, 'clash-party').state, 'unavailable')
  assert.equal(selectUpstream(findUpstreams([], [9001], { flclash: ports }), 'auto').state, 'unavailable')
  assert.deepEqual(findUpstreams(owned, [9000], { flclash: parseClientPorts('port: 0\nsocks-port: 9002') }), [])
  assert.deepEqual(findUpstreams(owned, [9001], {}).map(item => item.port), [9001])
})

const app: Application = { id: 'music', name: 'Music', mode: 'proxy', path: 'C:\\Apps\\Player\\Music.exe', processes: ['Music.exe'], category: '', source: 'manual' }
async function upstreamServer(t: TestContext, label: string) {
  const server = http.createServer((_req, res) => res.writeHead(405).end())
  server.on('connect', (req, socket) => {
    if (req.url !== 'media.example.test:80') { socket.destroy(); return }
    socket.write('HTTP/1.1 200 OK\r\n\r\n')
    socket.once('data', () => socket.end('HTTP/1.1 200 OK\r\nContent-Length: ' + label.length + '\r\nConnection: close\r\n\r\n' + label))
    socket.on('error', () => socket.destroy())
  })
  server.listen(0, '127.0.0.1')
  await once(server, 'listening')
  t.after(() => { server.closeAllConnections(); server.close() })
  return (server.address() as { port: number }).port
}
function request(port: number) {
  return new Promise<string>((resolve, reject) => {
    const req = http.get({ host: '127.0.0.1', port, path: 'http://media.example.test/music', agent: false }, res => {
      let body = ''; res.on('data', chunk => { body += chunk }); res.on('end', () => resolve(res.statusCode + ':' + body)); res.on('error', reject)
    })
    req.setTimeout(4000, () => req.destroy(Error('timeout'))); req.on('error', reject)
  })
}
test('同一应用监听随客户端切换和恢复；双客户端按系统代理选择，归属不明时拒绝新代理请求', async t => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'approute-auto-'))
  const a: UpstreamCandidate = { client: 'clash-party', port: await upstreamServer(t, 'clash'), pid: 100, rank: 0, system: false }
  const b: UpstreamCandidate = { client: 'flclash', port: await upstreamServer(t, 'flclash'), pid: 101, rank: 0, system: false }
  const verge: UpstreamCandidate = { client: 'clash-verge-rev', port: await upstreamServer(t, 'verge'), pid: 104, rank: 0, system: true }
  const generic: UpstreamCandidate = { client: 'system-http', port: await upstreamServer(t, 'system'), pid: 105, rank: 2, system: true }
  let available = [a]
  let fail = false, reads = 0
  const detect = async () => { reads++; if (fail) throw Error('fixture OS snapshot failed'); return available }
  let service = new LocalRoutingService(root, undefined, undefined, detect)
  t.after(async () => { service.close(); await fs.rm(root, { recursive: true, force: true }) })
  const start = await service.status()
  assert.equal(start.localRouting?.upstream?.client, 'clash-party')
  await assert.rejects(fs.stat(service.statePath), { code: 'ENOENT' })
  const saved = await service.applyAutomatically({ revision: start.revision, applications: [app] })
  const entry = saved.status.localRouting!.entries[0].port
  const bytes = await fs.readFile(service.statePath, 'utf8')
  assert.equal(JSON.parse(bytes).upstreamPort, undefined)
  assert.equal(await request(entry), '200:clash')
  assert.equal(registeredProxyOwner('NewClient', 'D:\\Net\\NewClient.exe', false), undefined)
  assert.equal(registeredProxyOwner('NewClient', 'D:\\Net\\NewClient.exe', true), 'system-http')
  assert.equal(registeredProxyOwner('node', 'D:\\Net\\node.exe', true), undefined)
  assert.equal(registeredProxyOwner('Unknown', '', true), undefined)
  assert.deepEqual(findUpstreams([{client:'system-http',port:7001,pid:105},{client:'system-http',port:7999,pid:105}], [7001], {}).map(item=>item.port),[7001])
  available = [a,verge]
  assert.equal(selectUpstream(available, 'system-http').client, 'clash-verge-rev')
  assert.equal(await request(entry), '200:verge')
  available = [b,generic]
  assert.equal(await request(entry), '200:system')
  assert.equal(await fs.readFile(service.statePath, 'utf8'), bytes)
  available = [b]
  assert.equal(await request(entry), '200:flclash')
  assert.ok((await service.status()).localRouting!.entries[0].lastForwardedAt)
  available = [{ ...b, pid: 202 }]
  assert.equal((await service.status()).localRouting!.entries[0].lastForwardedAt, undefined)
  available = [a, b]
  let status = await service.status()
  assert.equal(status.localRouting?.upstream?.state, 'ambiguous')
  assert.equal(routingPresentation(app, status).label, '选择代理客户端')
  assert.equal(await request(entry), '502:')
  available = [a, { ...b, system: true }]
  assert.equal(await request(entry), '200:flclash')
  available = [{ ...a, system: true }, b]
  assert.equal(await request(entry), '200:clash')
  available = []
  assert.equal(await request(entry), '502:')
  available = [b]
  assert.equal(await request(entry), '200:flclash')
  fail = true
  assert.equal(await request(entry), '502:')
  fail = false
  assert.equal(await fs.readFile(service.statePath, 'utf8'), bytes)
  service.close()
  service = new LocalRoutingService(root, undefined, undefined, detect)
  status = await service.status()
  assert.equal(status.revision, saved.status.revision)
  assert.equal(status.localRouting!.entries[0].port, entry)
  assert.equal(await request(entry), '200:flclash')
  const pinned = await service.setUpstream({ mode: 'clash-party', revision: status.revision })
  assert.equal(pinned.localRouting?.upstream?.state, 'unavailable')
  assert.equal(await request(entry), '502:')
  available = [a, { ...b, system: true }]
  assert.equal(await request(entry), '200:clash')
  const automatic = await service.setUpstream({ mode: 'auto', revision: pinned.revision })
  assert.equal(automatic.localRouting?.upstream?.client, 'flclash')
  const manual = await service.setUpstream({ revision: automatic.revision, port: a.port })
  const old = JSON.parse(await fs.readFile(service.statePath, 'utf8'))
  delete old.upstreamMode
  await fs.writeFile(service.statePath, JSON.stringify(old))
  const before = reads
  assert.equal((await service.status()).localRouting?.upstream?.mode, 'manual')
  assert.equal(await request(entry), '200:clash')
  assert.equal(reads, before)
  await assert.rejects(service.setUpstream({ mode: 'auto', port: a.port, revision: manual.revision }), /端口/)
  const again = await service.setUpstream({ mode: 'auto', revision: manual.revision })
  available = [{ ...b, port: entry }]
  assert.equal(await request(entry), '502:')
  assert.equal(again.localRouting?.upstream?.client, 'flclash')
  const beforeRecover = reads
  await service.recoverAll()
  assert.equal(reads, beforeRecover)
})
