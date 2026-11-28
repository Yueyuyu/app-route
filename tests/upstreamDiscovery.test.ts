import assert from 'node:assert/strict'
import { test } from 'node:test'
import { findUpstreams, identifyProxyProcess, macProxyPorts, parseClientPorts, selectUpstream, windowsProxyPorts } from '../src/main/platform/upstreamPorts.ts'
import { macListeners, windowsListeners } from '../src/main/platform/upstreamDiscovery.ts'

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
