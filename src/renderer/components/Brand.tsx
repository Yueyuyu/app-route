import { useId } from 'react'
import { t } from '../i18n'

export function BrandMark({ size = 28 }: { size?: number }) {
  const id = useId().replace(/:/g, '')
  return <svg width={size} height={size} viewBox="0 0 64 64" fill="none" role="img" aria-hidden="true" className="brand-mark-svg">
    <defs>
      <linearGradient id={`ap-a-${id}`} x1="10" y1="12" x2="36" y2="54" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#4F46E5" />
        <stop offset="100%" stopColor="#2563EB" />
      </linearGradient>
      <linearGradient id={`ap-b-${id}`} x1="34" y1="14" x2="56" y2="50" gradientUnits="userSpaceOnUse">
        <stop offset="0%" stopColor="#0EA5E9" />
        <stop offset="100%" stopColor="#10B981" />
      </linearGradient>
    </defs>
    <path d="M29.2 7.8 C30.6 6.2 33 7.2 33 9.3 V27.5 C33 30.2 31.6 32.7 29.4 34.2 L16.2 43.2 C14.5 44.3 12.2 43.3 11.9 41.3 L7.6 33.8 C6.8 32.3 7 30.5 8.1 29.2 L29.2 7.8 Z" fill={`url(#ap-a-${id})`} />
    <path d="M36.8 14.5 C36.8 12.4 39.2 11.4 40.7 12.9 L55.9 28.5 C57.2 29.8 57.3 31.9 56.1 33.4 L36.6 55.6 C35.1 57.3 32.4 56.2 32.4 53.9 V38.5 C32.4 35.8 33.7 33.3 35.9 31.8 L36.8 31.2 V14.5 Z" fill={`url(#ap-b-${id})`} />
    <circle cx="24" cy="49.5" r="5.5" fill="#3B82F6" />
  </svg>
}

export function Brand({ compact = false }: { compact?: boolean }) {
  return <div className={`brand${compact ? ' brand-compact' : ''}`} aria-label="AppRoute">
    <span className="brand-mark-badge"><BrandMark size={compact ? 26 : 30} /></span>
    {!compact && <span className="brand-copy">
      <strong className="brand-title">AppRoute</strong>
      <small className="brand-badge">{t('应用分流')}</small>
    </span>}
  </div>
}
