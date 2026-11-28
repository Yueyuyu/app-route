import http from 'node:http'
import net from 'node:net'
import dns from 'node:dns'
import tls from 'node:tls'
import { once } from 'node:events'
import type { Duplex } from 'node:stream'

export interface ApplicationOutlet { mode: 'direct' | 'proxy'; upstream?: number; generation?: string }
export const loopback = '127.0.0.1'
const timeout = 12_000
const hopHeaders = ['connection', 'keep-alive', 'proxy-authenticate', 'proxy-authorization', 'proxy-connection', 'te', 'trailer', 'transfer-encoding', 'upgrade']

function headersForPeer(headers: http.IncomingHttpHeaders) {
  const result = { ...headers }
  for (const name of [...hopHeaders, ...(headers.connection ?? '').split(',')]) delete result[name.trim().toLowerCase()]
  return result
}

function loopbackAddress(input: string) {
  const host = input.toLowerCase().replace(/^\[|\]$/g, '').replace(/\.$/, '')
  return host === 'localhost' || host.endsWith('.localhost') || host.startsWith('127.') || host === '0.0.0.0' ||
    host === '::' || host === '::1' || host.startsWith('::ffff:')
}

function targetFor(input: string, connect: boolean) {
  if (connect && !/^(\[[\da-f:]+\]|[\w.-]+):[1-9]\d{0,4}$/i.test(input)) throw Error('invalid authority')
  const url = new URL(connect ? 'http://' + input : input)
  const host = url.hostname.replace(/^\[|\]$/g, '')
  if (url.protocol !== 'http:' || url.port === '0' || !host || loopbackAddress(host) || url.username || url.password || url.hash) throw Error('invalid destination')
  return { url, host, port: Number(url.port || 80) }
}

type Target = ReturnType<typeof targetFor>
function dialDirect(target: Target) {
  // 校验实际选中的 DNS 结果，避免域名别名把请求带回本机控制服务。
  return net.connect({ host: target.host, port: target.port, autoSelectFamily: false,
    lookup(name, options, callback) {
      dns.lookup(name, { family: typeof options.family === 'number' ? options.family : 0, all: false }, (err, address, family) => {
        callback(err ?? (loopbackAddress(address ?? '') ? Error('local destination') : null), address, family)
      })
    },
  })
}

/** 上游固定只收到标准 CONNECT。即使误填控制端口，也不会向它发送控制 API 的写请求。 */
function openUpstream(target: Target, upstream: number, signal: AbortSignal): Promise<net.Socket> {
  return new Promise((resolve, reject) => {
    const authority = (target.host.includes(':') ? '[' + target.host + ']' : target.host) + ':' + target.port
    const req = http.request({ host: loopback, port: upstream, method: 'CONNECT', path: authority, headers: { host: authority }, agent: false, signal })
    const timer = setTimeout(() => req.destroy(Error('timeout')), timeout)
    req.once('error', err => { clearTimeout(timer); reject(err) })
    req.once('connect', (res, socket, head) => {
      clearTimeout(timer)
      if (res.statusCode !== 200) { socket.destroy(); reject(Error('upstream refused')); return }
      if (head.length) socket.unshift(head)
      resolve(socket)
    })
    req.end()
  })
}

/** 复用应用实际使用的 CONNECT 握手；不经过应用入口，不产生应用验证记录。 */
export async function checkUpstreamConnection(port: number) {
  const signal = AbortSignal.timeout(5000)
  const target = targetFor('github.com:443', true)
  const socket = await openUpstream(target, port, signal)
  // 部分上游会提前回应 200。目标通过 TLS 证书验证后才能证明隧道可用。
  try {
    const peer = tls.connect({ socket, servername: target.host, rejectUnauthorized: true })
    try { await once(peer, 'secureConnect', { signal }) }
    finally { peer.destroy() }
  } finally { socket.destroy() }
}

export async function listenForApplication(port: number, outlet: (host: string) => ApplicationOutlet | undefined | Promise<ApplicationOutlet | undefined>,
  observed: (choice: ApplicationOutlet) => void, direct = dialDirect, systemProxyPorts: () => readonly number[] = () => [],
  authenticate?: (header?: string) => ((bytes: number, mode: ApplicationOutlet['mode']) => void) | undefined) {
  const processObservations = new WeakMap<Duplex, (received: number, mode: ApplicationOutlet['mode']) => void>()
  const nested = new WeakSet<Duplex>()
  const sockets = new Set<Duplex>()
  const track = <T extends Duplex>(socket: T) => {
    sockets.add(socket)
    socket.once('close', () => sockets.delete(socket))
    return socket
  }
  async function open(target: Target, choice: ApplicationOutlet, client: Duplex) {
    const abort = new AbortController()
    const cancel = () => abort.abort()
    client.once('close', cancel)
    try {
      let socket: net.Socket
      if (choice.mode === 'proxy') {
        if (!choice.upstream) throw Error('no upstream')
        socket = await openUpstream(target, choice.upstream, abort.signal)
      } else {
        socket = direct(target)
        await new Promise<void>((resolve, reject) => {
          const stop = () => socket.destroy(Error('closed'))
          const timer = setTimeout(() => socket.destroy(Error('timeout')), timeout)
          const finish = (err?: Error) => {
            clearTimeout(timer); abort.signal.removeEventListener('abort', stop)
            socket.removeListener('connect', connected); socket.removeListener('error', failed)
            if (err) reject(err); else resolve()
          }
          const connected = () => finish(), failed = (err: Error) => finish(err)
          socket.once('connect', connected); socket.once('error', failed)
          abort.signal.addEventListener('abort', stop, { once: true })
        })
      }
      if (client.destroyed) { socket.destroy(); throw Error('closed') }
      return track(socket)
    } finally { client.removeListener('close', cancel) }
  }

  async function connectFor(target: Target, client: Duplex) {
    const choice = await outlet(target.host)
    if (!choice || client.destroyed) return
    return { choice, socket: await open(target, choice, client) }
  }

  const server = http.createServer({ headersTimeout: 15_000, requestTimeout: 60_000 }, (req, res) => {
    let target: Target
    try { target = targetFor(req.url ?? '', false) } catch { res.writeHead(400).end(); return }
    const fail = () => { if (!res.headersSent) res.writeHead(502).end(); else res.destroy() }
    void connectFor(target, req.socket).then(connection => {
      if (!connection) { if (!res.destroyed) res.writeHead(503).end(); return }
      const { choice, socket } = connection
      const agent = new http.Agent()
      agent.createConnection = () => socket
      const readBeforeRequest = socket.bytesRead
      const peer = http.request({ hostname: target.host, port: target.port, path: target.url.pathname + target.url.search, agent,
        method: req.method, headers: { ...headersForPeer(req.headers), host: target.url.host } }, incoming => {
        observed(choice)
        const proof = processObservations.get(req.socket)
        const status = incoming.statusCode ?? 502
        const received = socket.bytesRead - readBeforeRequest
        // HEAD 和重定向可能只有响应头。从发送目标请求前计数，排除上游 CONNECT 的握手字节。
        if (proof && received > 0 && status >= 200 && status < 400) proof(received, choice.mode)
        else if (proof) incoming.once('data', data => proof(data.length, choice.mode))
        res.writeHead(status, headersForPeer(incoming.headers))
        incoming.on('error', () => res.destroy())
        incoming.pipe(res)
      })
      peer.setTimeout(timeout, () => peer.destroy())
      peer.on('error', fail)
      res.once('close', () => { peer.destroy(); agent.destroy() })
      req.on('error', () => peer.destroy())
      req.pipe(peer)
    }).catch(fail)
  })
  server.on('connection', socket => track(socket))
  server.on('connect', (req, client, head) => {
    const reject = (code: number) => { if (!client.destroyed) client.end('HTTP/1.1 ' + code + ' Proxy error\r\nConnection: close\r\n\r\n') }
    // Windows 应用可能已经使用系统 HTTP 代理。仅解开已核实的数据端口处的一层 CONNECT。
    // 复用同一个 HTTP 解析器处理内层请求，所有目标仍需通过普通目标校验。
    const systemProxy = /^127\.0\.0\.1:([1-9]\d{0,4})$/.exec(req.url ?? '')
    const processProof = authenticate?.(req.headers['proxy-authorization'])
    if (processProof && !nested.has(client)) processObservations.set(client, processProof)
    if (processProof && systemProxy && systemProxyPorts().includes(Number(systemProxy[1])) && !nested.has(client)) {
      nested.add(client)
      client.write('HTTP/1.1 200 Connection Established\r\n\r\n')
      client.pause()
      if (head.length) client.unshift(head)
      server.emit('connection', client)
      client.resume()
      return
    }
    let target: Target
    try { target = targetFor(req.url ?? '', true) } catch { reject(400); return }
    client.on('error', () => client.destroy())
    void connectFor(target, client).then(connection => {
      if (!connection) { reject(503); return }
      const { choice, socket: remote } = connection
      remote.on('error', () => client.destroy())
      remote.once('close', () => client.destroy())
      client.once('close', () => remote.destroy())
      client.write('HTTP/1.1 200 Connection Established\r\n\r\n')
      if (head.length) remote.write(head)
      // CONNECT 成功只表示隧道已建立。收到目标端的首个数据包才记录实际转发。
      remote.once('data', data => { observed(choice); processObservations.get(client)?.(data.length, choice.mode) })
      client.pipe(remote); remote.pipe(client)
    }).catch(() => reject(502))
  })
  server.maxConnections = 128
  server.on('clientError', (_error, socket) => socket.destroy())
  await new Promise<void>((resolve, reject) => {
    server.once('error', reject)
    server.listen({ port, host: loopback, exclusive: true }, () => { server.removeListener('error', reject); resolve() })
  })
  return { port: (server.address() as net.AddressInfo).port, close() { server.close(); for (const socket of sockets) socket.destroy() } }
}
