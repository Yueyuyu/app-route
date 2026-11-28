import { spawn, type ChildProcessWithoutNullStreams } from 'node:child_process'
import { createInterface } from 'node:readline'

/** AppRoute 内置 Windows 服务的定长操作码。每次应答只对应一个已鉴权会话。 */
const number = (value: number) => { const b = Buffer.alloc(4); b.writeUInt32LE(value); return b }
function string(value: string | null) {
  if (value === null) return number(0xffffffff)
  const b = Buffer.from(value, 'utf8')
  return Buffer.concat([number(b.length), b])
}
const encode = (op: number, ...args: (number | string | null)[]) => Buffer.concat([number(op), ...args.map(v => typeof v === 'number' ? number(v) : string(v))])
export const request = {
  hello: () => encode(1),
  addProxy: (udp: boolean, port: number, proof?: string) => encode(2, Number(udp), '127.0.0.1', port, proof ? 'approute' : null, proof ?? null, 1),
  removeProxy: (id: number) => encode(4, id),
  addRule: (paths: string, hosts: string, ports: string, udp: boolean, action: 'proxy' | 'direct' | 'block', config: number, local: boolean) =>
    encode(6, paths, hosts, ports, '*', Number(udp), { proxy: 0, direct: 1, block: 2 }[action], config, Number(local)),
  removeRule: (id: number) => encode(9, id),
  start: () => encode(15),
  flows: () => encode(19, 400),
}
export interface NativeFlow { rule: number; proxy: number; pid: number; udp: boolean; received: number; process: string; age: number }
export function flowsFrom(data: Buffer): NativeFlow[] {
  let offset = 0
  function u32() { const v = data.readUInt32LE(offset); offset += 4; return v }
  function str() {
    const length = u32()
    if (length > 1024 || offset + length > data.length) throw Error('Windows 分流服务响应无效。')
    const value = data.toString('utf8', offset, offset + length); offset += length; return value
  }
  const count = u32()
  if (count > 400) throw Error('Windows 分流服务响应无效。')
  const flows: NativeFlow[] = []
  for (let i = 0; i < count; i++) {
    u32(); u32()
    const pid = u32(), flags = u32()
    u32()
    const proxy = u32(), rule = u32(), age = u32()
    u32(); u32()
    const received = Math.min(Number.MAX_SAFE_INTEGER, u32() + u32() * 0x100000000)
    const process = str(); str() // 不保存目的地址和连接内容。
    flows.push({ rule, proxy, pid, udp: Boolean(flags & 1), received, process, age })
  }
  if (offset !== data.length) throw Error('Windows 分流服务响应无效。')
  return flows
}
export interface RouterChannel { send(frame: Buffer): Promise<Buffer>; close(): void }
export const unavailable = 'Windows 分流组件未就绪或正被其他程序使用。'
export async function openRouterChannel(executable: string, guard: string, generation: string): Promise<RouterChannel> {
  const child: ChildProcessWithoutNullStreams = spawn(executable, [guard, generation], { stdio: 'pipe', windowsHide: true })
  const lines = createInterface({ input: child.stdout, crlfDelay: Infinity })
  const iterator = lines[Symbol.asyncIterator]()
  let stopped = false
  function close() { if (!stopped) { stopped = true; child.stdin.end(); child.kill(); lines.close() } }
  child.on('error', close); child.stdin.on('error', close); child.stderr.resume()
  async function read() {
    let timer: NodeJS.Timeout | undefined
    try {
      const item = await Promise.race([iterator.next(), new Promise<never>((_, reject) => { timer = setTimeout(() => reject(Error(unavailable)), 6500) })])
      if (item.done || item.value.length > 87384) throw Error(unavailable)
      return item.value
    } catch { close(); throw Error(unavailable) }
    finally { clearTimeout(timer) }
  }
  const ready = await read()
  if (ready !== 'READY') { close(); throw Error(ready === 'DENIED' ? '当前 Windows 用户无权使用分流组件。' : unavailable) }
  return { close, async send(frame) {
    if (stopped || !child.stdin.writable) throw Error(unavailable)
    child.stdin.write(frame.toString('base64') + '\n')
    const value = await read()
    if (!/^[A-Za-z0-9+/]+={0,2}$/.test(value)) { close(); throw Error(unavailable) }
    return Buffer.from(value, 'base64')
  } }
}
