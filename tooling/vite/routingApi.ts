import type { Connect, Plugin } from 'vite'
import { randomBytes, timingSafeEqual } from 'node:crypto'
import type { IncomingMessage } from 'node:http'
import path from 'node:path'
import { LocalRoutingService } from '../../src/main/services/localRoutingService.ts'
import { localRoutingAction } from '../../src/main/services/localRoutingActions.ts'
import { appRouteDataDirectory } from '../../src/main/platform/paths.ts'
import { previewPort } from './applicationScanner.ts'

async function readBody(request: IncomingMessage): Promise<unknown> {
  let size = 0
  const chunks: Buffer[] = []
  for await (const chunk of request) {
    size += chunk.length
    if (size > 128 * 1024) throw new Error('请求过大。')
    chunks.push(Buffer.from(chunk))
  }
  return JSON.parse(Buffer.concat(chunks).toString('utf8') || '{}')
}

export function createRoutingApi(service: Parameters<typeof localRoutingAction>[0]): Connect.NextHandleFunction {
  const session = randomBytes(32).toString('hex')
  return async (request, response, next) => {
    const route = request.url?.split('?')[0]
    if (!route?.startsWith('/api/integration/')) return next()
    response.setHeader('Content-Type', 'application/json; charset=utf-8')
    response.setHeader('Cache-Control', 'no-store')
    const host = request.headers.host ?? ''
    const origin = request.headers.origin
    const local = [`127.0.0.1:${previewPort}`, `localhost:${previewPort}`].includes(host) && request.headers['x-approute-ui'] === '1' && (!origin || origin === `http://${host}`)
    const supplied = request.headers['x-approute-session']
    const authorized = typeof supplied === 'string' && /^[a-f0-9]{64}$/.test(supplied) && timingSafeEqual(Buffer.from(supplied), Buffer.from(session))
    if (!local || (request.method === 'POST' && (!authorized || origin !== `http://${host}`))) {
      response.statusCode = 403; response.end(JSON.stringify({ error: '请求来源或会话无效，请刷新 AppRoute 页面。' })); return
    }
    try {
      let result: unknown
      if (request.method === 'GET' && route === '/api/integration/session') result = { session }
      else if (request.method === 'GET' && route === '/api/integration/status') result = await service.status()
      else if (request.method === 'POST') {
        if (request.headers['content-type'] !== 'application/json') throw new Error('请求格式无效。')
        const body = await readBody(request)
        result = await localRoutingAction(service, route.slice('/api/integration/'.length), body)
      } else { response.statusCode = 405; result = { error: '不支持的请求方法。' } }
      response.end(JSON.stringify(result))
    } catch (error) {
      response.statusCode = 400
      // 仅展示业务错误；底层文件异常可能包含个人路径，统一收敛。
      const text = error instanceof Error && !(error as NodeJS.ErrnoException).code ? error.message : '本机操作失败，请运行离线恢复工具或查看本机配置。'
      response.end(JSON.stringify({ error: text }))
    }
  }
}

export function routingApi(): Plugin {
  const service = new LocalRoutingService(path.join(appRouteDataDirectory(), 'development-preview'))
  const configure = (server: Pick<import('vite').ViteDevServer, 'middlewares' | 'httpServer'>) => {
    server.middlewares.use(createRoutingApi(service))
    server.httpServer?.once('close', () => service.close())
  }
  return { name: 'approute-routing-api', configureServer: configure, configurePreviewServer: configure }
}
