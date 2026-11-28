import { spawnSync } from 'node:child_process'
import fs from 'node:fs/promises'
import os from 'node:os'
import path from 'node:path'
import { sandboxEnvironment } from './lib/testSandbox.mjs'

const root = await fs.mkdtemp(path.join(os.tmpdir(), 'approute-unit-'))
try {
  const env = sandboxEnvironment(root)
  await Promise.all([env.HOME, env.APPDATA, env.LOCALAPPDATA, env.TEMP].map(folder => fs.mkdir(folder, { recursive: true })))
  const files = (await fs.readdir('tests')).filter(file => file.endsWith('.test.ts')).map(file => path.join('tests', file))
  const result = spawnSync(process.execPath, ['--test', ...files], { env, stdio: 'inherit' })
  if (result.error) throw result.error
  process.exitCode = result.status ?? 1
} finally {
  await fs.rm(root, { recursive: true, force: true })
}
