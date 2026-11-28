import test from 'node:test'
import assert from 'node:assert/strict'
import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { withLock } from '../src/main/storage/localState.ts'

test('withLock 可清理超时的空锁文件且正常释放句柄', async t => {
  const root = await fs.mkdtemp(path.join(os.tmpdir(), 'approute-lock-'))
  t.after(() => fs.rm(root, { recursive: true, force: true }))
  const lock = path.join(root, 'operation.lock')
  await fs.writeFile(lock, '')
  const past = new Date(Date.now() - 15000)
  await fs.utimes(lock, past, past)
  const ran = await withLock(root, async () => 'ok')
  assert.equal(ran, 'ok')
  await assert.rejects(fs.access(lock))
})
