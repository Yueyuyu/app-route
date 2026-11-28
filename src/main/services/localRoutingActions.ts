import type { LocalRoutingService } from './localRoutingService.ts'
import { externalWriteDisabled } from './localRoutingService.ts'

type RoutingActions = Pick<LocalRoutingService, 'status' | 'recoverAll' | 'diagnose' | 'applyAutomatically'> & Partial<Pick<LocalRoutingService, 'setUpstream' | 'setDomainExceptions' | 'enableWindowsRouting'>>

export function localRoutingAction(service: RoutingActions, action: string, body: any = {}) {
  switch (action) {
    case 'status':
    case 'reconcile': return service.status()
    case 'apply-automatic': return service.applyAutomatically(body)
    case 'diagnose': return service.diagnose()
    case 'recover': return service.recoverAll()
    case 'domain-exceptions': if (service.setDomainExceptions) return service.setDomainExceptions(body); break
    case 'windows-enable': if (service.enableWindowsRouting) return service.enableWindowsRouting(); break
    case 'upstream': if (service.setUpstream) return service.setUpstream(body); break
  }
  throw new Error(externalWriteDisabled)
}
