import type { LocalRoutingService } from './localRoutingService.ts'
import { externalWriteDisabled } from './localRoutingService.ts'

import { parseDesktopMessage } from '../../shared/desktopContract.ts'

type RoutingActions = Pick<LocalRoutingService, 'status' | 'recoverAll' | 'diagnose' | 'applyAutomatically'> & Partial<Pick<LocalRoutingService, 'setUpstream' | 'setDomainExceptions' | 'enableWindowsRouting'>>

const supported = new Set(['status', 'reconcile', 'apply-automatic', 'diagnose', 'recover', 'domain-exceptions', 'windows-enable', 'upstream'])
export function localRoutingAction(service: RoutingActions, action: string, input?: unknown) {
  if (!supported.has(action)) throw new Error(externalWriteDisabled)
  const { action: name, body } = parseDesktopMessage('integration.' + action, input)
  switch (name) {
    case 'integration.status':
    case 'integration.reconcile': return service.status()
    case 'integration.apply-automatic': return service.applyAutomatically(body)
    case 'integration.diagnose': return service.diagnose()
    case 'integration.recover': return service.recoverAll()
    case 'integration.domain-exceptions': if (service.setDomainExceptions) return service.setDomainExceptions(body); break
    case 'integration.windows-enable': if (service.enableWindowsRouting) return service.enableWindowsRouting(); break
    case 'integration.upstream': if (service.setUpstream) return service.setUpstream(body); break
  }
  throw new Error(externalWriteDisabled)
}
