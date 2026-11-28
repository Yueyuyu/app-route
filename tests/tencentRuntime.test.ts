import assert from 'node:assert/strict'
import test from 'node:test'
import { identifyProcessFamily } from '../src/core/processFamily.ts'
import { trustedTencentRuntimes } from '../src/main/platform/windows/tencentRuntime.ts'
import type { Application } from '../src/shared/application.ts'

test('两份同名的腾讯运行组件按产品目录、父进程和数字签名分别归属', async () => {
  const roaming = 'C:\\Profile\\Roaming'
  const weixin = 'D:\\Weixin\\Weixin.exe', music = 'D:\\QQMusic\\QQMusic.exe'
  const wxRuntime = roaming + '\\Tencent\\xwechat\\xplugin\\plugins\\RadiumWMPF\\WeChatAppEx.exe'
  const qqRuntime = roaming + '\\Tencent\\QQMusic\\wmpf\\2.2.3.465\\runtime\\WeChatAppEx.exe'
  const shared = roaming + '\\Other\\WeChatAppEx.exe'
  const processes = [weixin, music, wxRuntime, qqRuntime, shared].map((file, index) => ({
    pid: index + 1, parentPid: [0, 0, 1, 2, 1][index], path: file,
  }))
  const files = processes.map(p => p.path)
  const makeApp = (file: string): Application => ({ id: file, name: file, path: file, source: 'scan', category: '', mode: 'direct', processes: [] })
  for (const [main, expected] of [[weixin, wxRuntime], [music, qqRuntime]]) {
    const app = makeApp(main)
    const verified = await trustedTencentRuntimes(main, files, roaming, async () => true)
    assert.deepEqual(verified, [expected])
    assert.deepEqual(identifyProcessFamily(app, processes, [], verified).processPaths, [main, expected])
    const outsideTree = processes.map(p => p.path === expected ? { ...p, parentPid: 0 } : p)
    assert.deepEqual(identifyProcessFamily(app, outsideTree, [], verified).processPaths, [main])
    assert.deepEqual(identifyProcessFamily(app, [], [expected], verified).processPaths, [main, expected])
    for (const invalid of [main, expected]) {
      const rejected = await trustedTencentRuntimes(main, files, roaming, async file => file !== invalid)
      assert.deepEqual(identifyProcessFamily(app, processes, [expected], rejected).processPaths, [main])
    }
  }
})
