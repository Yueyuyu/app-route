import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react'
import type { Application } from '../../shared/application'
import type { ApplicationIconState } from '../../shared/applicationIcon'
import { settingsError } from '../settingsError'

import type { DesktopArgs } from '../../shared/desktopContract'

type IconAction = 'state' | 'scan' | 'register' | 'replace' | 'reset'
let session: string | undefined
async function iconRequest<K extends IconAction>(action: K, ...args: DesktopArgs<`icons.${NoInfer<K>}`>): Promise<ApplicationIconState> {
  const body = args[0]
  if (window.appRoute) return window.appRoute.request(`icons.${action}` as const, ...args)
  if (body !== undefined && !session) {
    const response = await fetch('/api/icons/session', { headers: { 'X-AppRoute-UI': '1' } })
    if (!response.ok) throw new Error('无法建立图标管理会话，请刷新页面。')
    session = (await response.json()).session
  }
  const response = await fetch(`/api/icons/${action}`, { method: body === undefined ? 'GET' : 'POST',
    headers: { 'X-AppRoute-UI': '1', ...(body === undefined ? {} : { 'Content-Type': 'application/json', 'X-AppRoute-Session': session ?? '' }) },
    ...(body === undefined ? {} : { body: JSON.stringify(body) }) })
  const result = await response.json()
  if (response.status === 403) session = undefined
  if (!response.ok) throw new Error(result.error ?? '图标操作失败')
  return result
}

interface IconContextValue {
  state?: ApplicationIconState; error: string; busy: boolean; failedImages: string[]
  refresh: () => Promise<void>; scan: () => Promise<void>
  replace: (key: string, data: string) => Promise<void>; reset: (key: string) => Promise<void>
  reportFailure: (url: string) => void
}
const IconContext = createContext<IconContextValue | undefined>(undefined)
export const useApplicationIcons = () => useContext(IconContext)

export function ApplicationIconsProvider({ applications, children, onResolved }: { applications: Application[]; children: ReactNode; onResolved: (state: ApplicationIconState) => void }) {
  const [state, setState] = useState<ApplicationIconState>()
  const [error, setError] = useState('')
  const [busy, setBusy] = useState(false)
  const [failedImages, setFailedImages] = useState<string[]>([])
  const sequence = useRef(0)
  useEffect(() => { if (state) onResolved(state) }, [state, onResolved])
  const refresh = useCallback(async () => {
    const current = ++sequence.current
    try { const result = await iconRequest('state'); if (current === sequence.current) { setState(result); setError('') } }
    catch (e) { if (current === sequence.current) setError(settingsError(e, '图标读取失败')) }
  }, [])
  // 草稿中的模式变化不触发图标写入；旧 data URL 首次登记后可迁移到本机缓存。
  const identities = JSON.stringify(applications.map(({ id, name, processes, category, source, icon }) => ({ id, name, processes, category, source, ...(icon?.startsWith('data:image/png;base64,') ? { icon } : {}) })))
  useEffect(() => {
    let active = true
    let timer: number | undefined
    // 先绘制缓存列表；StrictMode 重挂和新扫描取代旧资料时不继续排队登记旧批次。
    const register = async () => {
      try {
        const items = JSON.parse(identities) as Application[]
        for (let i = 0; i < items.length && active; i += 20) await iconRequest('register', { applications: items.slice(i, i + 20) })
        if (active) await refresh()
      } catch (e) { if (active) setError(settingsError(e, '图标登记失败')) }
    }
    const frame = window.requestAnimationFrame(() => { timer = window.setTimeout(() => void register(), 0) })
    return () => { active = false; window.cancelAnimationFrame(frame); window.clearTimeout(timer) }
  }, [identities, refresh])
  async function mutate<K extends 'scan' | 'replace' | 'reset'>(action: K, ...args: DesktopArgs<`icons.${NoInfer<K>}`>) {
    setBusy(true); setError(''); const current = ++sequence.current
    try { const result = await iconRequest(action, ...args); if (current === sequence.current) { setState(result); setFailedImages([]) } }
    catch (e) { setError(settingsError(e, '图标操作失败')); throw e }
    finally { setBusy(false) }
  }
  const reportFailure = useCallback((url: string) => setFailedImages(current => current.includes(url) ? current : [...current, url]), [])
  return <IconContext.Provider value={{ state, error, busy, failedImages, refresh, reportFailure,
    scan: () => mutate('scan', {}), replace: (key, data) => mutate('replace', { key, data }), reset: key => mutate('reset', { key }) }}>{children}</IconContext.Provider>
}
