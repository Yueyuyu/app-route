import test from 'node:test'
import assert from 'node:assert/strict'
import { recommendRoutingForApplication } from '../src/core/routingRecommendations.ts'
import { pickActiveClient } from '../src/main/adapters/clientDiscovery.ts'
import type { DetectedProxyClient } from '../src/shared/proxyClient.ts'

test('本地分流建议仅对未设置应用提供提示，区分代理与直连且不自动修改应用', () => {
  assert.equal(recommendRoutingForApplication({ name: 'Cursor', processes: ['Cursor.exe'], mode: 'rule' })?.mode, 'proxy')
  assert.equal(recommendRoutingForApplication({ name: 'Telegram', processes: ['Telegram.exe'], mode: 'rule' })?.mode, 'proxy')
  assert.equal(recommendRoutingForApplication({ name: '微信', processes: ['WeChat.exe'], mode: 'rule' })?.mode, 'direct')
  assert.equal(recommendRoutingForApplication({ name: '网易云音乐', processes: ['cloudmusic.exe'], mode: 'rule' })?.mode, 'direct')
  assert.equal(recommendRoutingForApplication({ name: 'Cursor', processes: ['Cursor.exe'], mode: 'proxy' }), undefined)
  assert.equal(recommendRoutingForApplication({ name: '未知自研工具', processes: ['custom.exe'], mode: 'rule' }), undefined)
})

test('多代理客户端自动识别优先选择完整可用的运行客户端，其次选择当前运行的客户端', () => {
  const partyOffline: DetectedProxyClient = { id: 'clash-party', name: 'Clash Party', installed: true, running: false, apiReachable: false, routingSupport: 'offline', note: '' }
  const flRunning: DetectedProxyClient = { id: 'flclash', name: 'FlClash', installed: true, running: true, apiReachable: false, routingSupport: 'needs-controller', note: '' }
  const vergeOffline: DetectedProxyClient = { id: 'clash-verge-rev', name: 'Clash Verge Rev', installed: true, running: false, apiReachable: false, routingSupport: 'offline', note: '' }
  assert.equal(pickActiveClient([partyOffline, flRunning, vergeOffline], 'auto')?.id, 'flclash')

  const partyFull: DetectedProxyClient = { ...partyOffline, running: true, apiReachable: true, routingSupport: 'full' }
  assert.equal(pickActiveClient([partyFull, flRunning, vergeOffline], 'auto')?.id, 'clash-party')
  assert.equal(pickActiveClient([partyFull, flRunning, vergeOffline], 'flclash')?.id, 'flclash')
})
