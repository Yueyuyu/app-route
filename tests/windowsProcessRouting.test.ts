import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import http from 'node:http'
import net from 'node:net'
import os from 'node:os'
import path from 'node:path'
import { once } from 'node:events'
import test, { type TestContext } from 'node:test'
import { WindowsProcessRouter, processLeaseFile } from '../src/main/platform/windows/processRouter.ts'
import { listenForApplication } from '../src/main/services/applicationProxy.ts'
import { LocalRoutingService } from '../src/main/services/localRoutingService.ts'
import { identifyProcessFamily } from '../src/core/processFamily.ts'
import { routingPresentation } from '../src/core/applicationInventory.ts'
import type { Application } from '../src/shared/application.ts'
import type { WindowsRoutingStatus } from '../src/shared/windowsProcessRouting.ts'

const app: Application = { id: 'music', name: 'Music', mode: 'direct', source: 'scan', path: 'C:\\Apps\\Music\\Music.exe', processes: ['Music.exe'], category: '' }
function auth(rule: number, key: string) { return 'Basic ' + Buffer.from('421/' + rule + '/Music.exe:' + key).toString('base64') }
async function fixture(t: TestContext, family = async (a: Application, _verified?: string[]): Promise<Application> => ({ ...a, processPaths: [a.path!], processes: ['Music.exe'] })) {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'app-route-native-'))
  const origin = http.createServer((req, res) => {
    if (req.url === '/redirect') res.writeHead(302, { location: '/song', 'content-length': '0' }).end()
    else if (req.url === '/unavailable') res.writeHead(502, { 'content-length': '0' }).end()
    else res.end('native-path')
  })
  origin.listen(0, '127.0.0.1'); await once(origin,'listening')
  const dial = () => net.connect((origin.address() as net.AddressInfo).port, '127.0.0.1')
  let nextId = 100, closes = 0, secret = '', failNext = false, present = true
  const rules: { id: number; paths: string; host: string; protocol: number; action: number }[] = []
  const ops: number[] = []
  class Router extends WindowsProcessRouter {
    override async status(): Promise<WindowsRoutingStatus> { return { state: present ? 'ready' : 'missing' } }
  }
  const router = new Router(root,'fixture',async () => ({
    close() { closes++ },
    async send(frame) {
      const op = frame.readUInt32LE(); ops.push(op)
      let pos = 4
      const num = () => { const n = frame.readUInt32LE(pos); pos += 4; return n }
      const str = () => { const n = num(); if (n === 0xffffffff) return ''; const s = frame.toString('utf8',pos,pos+n); pos += n; return s }
      let result = 1
      if (op === 19) result = 0
      if (op === 2) { num(); str(); num(); str(); const key = str(); if (key) secret = key; result = ++nextId }
      if (op === 6) {
        const paths = str(), host = str(); str(); str()
        const protocol = num(), action = num()
        result = failNext ? 0 : ++nextId; failNext = false
        if (result) rules.push({ id: result, paths, host, protocol, action })
      }
      const out = Buffer.alloc(4); out.writeUInt32LE(result); return out
    },
  }), async () => false, family)
  const listener: typeof listenForApplication = (port,outlet,seen,_direct,system,proof) => listenForApplication(port,outlet,seen,dial,system,proof)
  const service = new LocalRoutingService(root,listener,undefined,async () => [{ client:'flclash',pid:77,port:7890,system:true,rank:0 }],router)
  t.after(async () => { service.close(); origin.close(); await fs.rm(root,{ recursive:true,force:true }) })
  return { root, router, service, ops, rules, key: () => secret, closes: () => closes, fail: () => { failNext = true }, missing: () => { present = false } }
}
function exchange(port: number, data: string, after?: string): Promise<string> {
  return new Promise((resolve,reject) => {
    let output = '', sent = false
    const socket = net.connect(port,'127.0.0.1',() => socket.write(data))
    socket.setTimeout(4500,() => socket.destroy(Error('timeout')))
    socket.on('error',reject)
    socket.on('data', chunk => {
      output += chunk.toString()
      if (after && !sent && output.includes('\r\n\r\n')) { sent = true; socket.write(after) }
      if (output.includes('native-path') || /HTTP\/1\.1 (?:400|502)/.test(output)) socket.end()
    })
    socket.on('close',() => resolve(output))
  })
}
test('进程分流会补入晚启动的可信辅助进程，核对和撤销并发时保留用户的新选择', async t => {
  const helper = 'C:\\Apps\\Music\\Helpers\\Player.exe'
  let calls = 0, hold = false
  let entered!: () => void, resume!: () => void
  const started = new Promise<void>(resolve => { entered = resolve })
  const paused = new Promise<void>(resolve => { resume = resolve })
  const family = async (a: Application, previous?: string[]) => {
    calls++
    if (previous && hold) { entered(); await paused }
    const paths = previous ? [a.path!, helper] : [a.path!]
    return { ...a, processPaths: paths, processes: paths.map(file => path.win32.basename(file)) }
  }
  const f = await fixture(t, family)
  await f.service.applyAutomatically({ revision: 'initial', applications: [app] })
  const poll = async (service: LocalRoutingService) => { await service.status(); await service.refreshProcessFamilies?.() }
  await poll(f.service)
  await poll(f.service)
  assert.equal(calls, 2)
  assert.deepEqual((await f.service.state()).managed[0].processPaths, [app.path, helper])
  assert.ok(f.rules.some(rule => rule.paths.split(';').includes(helper)))
  const other = await fixture(t, family)
  await other.service.applyAutomatically({ revision: 'initial', applications: [app] })
  hold = true
  const refresh = other.service.refreshProcessFamilies()
  await started
  await other.service.recoverAll()
  resume(); await refresh
  assert.equal((await other.service.state()).managed.length, 0)
  assert.equal(other.router.state(app.id), undefined)
})
test('切换联网方式时继续覆盖已经退出的可信辅助进程', async t => {
  const helper = 'C:\\Apps\\Music\\Helpers\\Audio.exe'
  const main = { pid: 41, parentPid: 1, path: app.path! }
  let running = [main, { pid: 42, parentPid: main.pid, path: helper }]
  const f = await fixture(t, async (application, previous) => identifyProcessFamily(application, running, previous))
  const first = await f.service.applyAutomatically({ revision: 'initial', applications: [app] })
  assert.deepEqual(first.status.managed[0].processPaths, [app.path, helper])
  running = [main]
  const changed = await f.service.applyAutomatically({ revision: first.status.revision, applications: [
    { ...app, mode: 'proxy', processPaths: ['C:\\Other\\Foreign.exe'] },
  ] })
  assert.deepEqual(changed.status.managed[0].processPaths, [app.path, helper])
  const udpRules = f.rules.filter(rule => rule.protocol === 1)
  assert.ok(udpRules.length > 0 && udpRules.every(rule => rule.paths.split(';').includes(helper)))
})
test('真实套接字验证进程命中与出口，拒绝伪造来源、控制端口及递归 CONNECT', async t => {
  const f = await fixture(t)
  const before = await f.service.status()
  const result = await f.service.applyAutomatically({ revision:before.revision,applications:[{...app,processPaths:['C:\\Fake\\Foreign.exe']}] })
  const endpoint = result.status.localRouting!.entries[0]
  const rule = f.rules.find(r => r.host === '127.0.0.1')!.id
  assert.deepEqual(f.rules.map(r => r.paths),[app.path,app.path])
  assert.equal(routingPresentation(app,result.status).label,'已应用，待新连接')
  const inner = 'GET http://music.example/song HTTP/1.1\r\nHost: music.example\r\nConnection: close\r\n\r\n'
  const outer = (port:number, proof:string) => 'CONNECT 127.0.0.1:' + port + ' HTTP/1.1\r\nHost: localhost\r\nProxy-Authorization: ' + proof + '\r\n\r\n'
  assert.match(await exchange(endpoint.port,outer(7890,auth(rule,'0'.repeat(48)))),/400/)
  assert.match(await exchange(endpoint.port,outer(9090,auth(rule,f.key()))),/400/)
  assert.match(await exchange(endpoint.port,outer(7890,auth(rule,f.key())),outer(7890,auth(rule,f.key()))),/400/)
  const redirect = inner.replace('/song', '/redirect')
  assert.match(await exchange(endpoint.port, redirect), /302 Found/)
  assert.match(await exchange(endpoint.port, outer(7890,auth(rule,f.key())), inner.replace('/song', '/unavailable')), /502 Bad Gateway/)
  assert.equal(f.router.state(app.id)?.evidence,undefined)
  assert.match(await exchange(endpoint.port, outer(7890,auth(rule,f.key())), redirect), /302 Found/)
  assert.ok((f.router.state(app.id)?.evidence?.received ?? 0) > 0, '经进程入口收到目标的无正文重定向也应验证连接')
  assert.match(await exchange(endpoint.port,outer(7890,auth(rule,f.key())),inner),/native-path/)
  const verified = await f.service.status()
  assert.equal(routingPresentation(app,verified).label,'已验证进程连接')
  const evidence = verified.localRouting!.entries[0].processRoute!.evidence!
  assert.equal(evidence.pid,421); assert.equal(evidence.protocol,'TCP'); assert.equal(evidence.mode,'direct'); assert.ok(evidence.received > 0)
  const stale = f.router.evidenceFor(app.id,auth(rule,f.key()))!
  const changed = await f.service.applyAutomatically({ revision:verified.revision,applications:[{...app,mode:'proxy'}] })
  stale(31,'direct')
  assert.equal(f.router.state(app.id)?.evidence,undefined)
  assert.equal(changed.status.localRouting!.entries[0].processRoute!.udp,'blocked')
  assert.ok(f.rules.some(r => r.protocol === 1 && r.action === 2))
})
test('授权缺失、进程规则写入失败和离线恢复均保留原有联网选择', async t => {
  const f = await fixture(t)
  // 建立历史手动入口，启动新版时不能把旧数据当作用户的新接管指令。
  const manual = new LocalRoutingService(f.root)
  const first = await manual.applyAutomatically({revision:'initial',applications:[app]})
  manual.close()
  const old = await f.service.status()
  assert.equal(old.localRouting!.entries[0].processRoute,undefined); assert.equal(f.ops.length,0)
  f.fail()
  await assert.rejects(f.service.applyAutomatically({revision:first.status.revision,applications:[app]}),/Windows/)
  assert.equal((await f.service.state()).revision,first.status.revision)
  const ready = await f.service.applyAutomatically({revision:first.status.revision,applications:[app]})
  const guard = path.join(f.root,processLeaseFile)
  const previous = await fs.readFile(guard,'utf8')
  const recovery = new LocalRoutingService(f.root)
  await recovery.recoverAll(); recovery.close()
  assert.notEqual(await fs.readFile(guard,'utf8'),previous)
  assert.equal((await f.service.status()).managed.length,0); assert.ok(f.closes() > 0)
  assert.notEqual(ready.status.revision,(await f.service.state()).revision)
  f.missing()
  const current = await f.service.state()
  await assert.rejects(f.service.applyAutomatically({revision:current.revision,applications:[app]}),/请先启用/)
  assert.equal((await f.service.state()).revision,current.revision)
})
