import {siteFlags} from '@/config/site-flags'

/**
 * Revisão de status ligada por flag ou por `?status=1`, este último só fora de
 * produção. `NEXT_PUBLIC_VERCEL_ENV` é inlinado no build pela Vercel, então em
 * produção a checagem da URL é eliminada estaticamente e a página segue estática.
 */
export function isStatusReviewActive(): boolean {
  if (siteFlags.showStatusReview) return true
  if (process.env.NEXT_PUBLIC_VERCEL_ENV === 'production') return false
  if (typeof window === 'undefined') return false
  return new URLSearchParams(window.location.search).get('status') === '1'
}
