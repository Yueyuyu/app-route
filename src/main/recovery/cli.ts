import { LocalRoutingService } from '../services/localRoutingService.ts'

async function main() {
  const service = new LocalRoutingService()
  try {
    const command = process.argv[2]
    if (command === 'recover') { console.log((await service.recoverAll()).message); return }
    if (command === 'doctor') { const state = await service.state(); console.log('本地入口记录数', state.managed.length); return }
    if (command === 'watch' || command === 'temporary-watch') { console.log('已保留历史事务；独立入口不操作上游。'); return }
    process.exitCode = 2
    console.log('用法：recovery.cjs recover | doctor')
  } finally { service.close() }
}
main().catch(error => { console.error(error instanceof Error ? error.message : '恢复未完成'); process.exitCode = 1 })
