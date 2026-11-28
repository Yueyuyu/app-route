import net from 'node:net'

/** 仅向已选本机数据端口协商 SOCKS5 UDP ASSOCIATE，不发送业务报文。 */
export async function hasLocalUdpRelay(port: number): Promise<boolean> {
  return new Promise(resolve => {
    const socket = net.connect({ host: '127.0.0.1', port })
    let greeting = true, buffer = Buffer.alloc(0), done = false
    const finish = (ok: boolean) => { if (!done) { done = true; clearTimeout(timer); socket.destroy(); resolve(ok) } }
    const timer = setTimeout(() => finish(false), 1000)
    socket.on('error', () => finish(false)); socket.on('close', () => finish(false))
    socket.once('connect', () => socket.write(Buffer.from([5, 1, 0])))
    socket.on('data', chunk => {
      const data = Buffer.isBuffer(chunk) ? chunk : Buffer.from(chunk)
      buffer = Buffer.concat([buffer, data])
      if (buffer.length > 512) return finish(false)
      if (greeting) {
        if (buffer.length < 2) return
        if (buffer.length !== 2 || buffer[0] !== 5 || buffer[1] !== 0) return finish(false)
        greeting = false; buffer = Buffer.alloc(0)
        socket.write(Buffer.from([5, 3, 0, 1, 0, 0, 0, 0, 0, 0])); return
      }
      if (buffer.length < 4) return
      if (buffer[0] !== 5 || buffer[1] !== 0 || buffer[2] !== 0 || ![1, 4].includes(buffer[3])) return finish(false)
      const size = buffer[3] === 1 ? 10 : 22
      if (buffer.length < size) return
      const address = buffer.subarray(4, size - 2)
      const loopback = address.every(byte => byte === 0) || (address.length === 4 ? address[0] === 127 : address.subarray(0, 15).every(byte => byte === 0) && address[15] === 1)
      finish(loopback && buffer.readUInt16BE(size - 2) > 0)
    })
  })
}
