import {getConsent} from '@/lib/consent'
import {isStatusReviewActive} from '@/lib/status-review'

declare global {
  interface Window {
    gtag?: (...args: unknown[]) => void
    posthog?: {
      capture?: (event: string, props?: Record<string, unknown>) => void
      identify?: (id: string, props?: Record<string, unknown>) => void
    }
  }
}

export type PricingEvent =
  | 'pricing_viewed'
  | 'pricing_cycle_changed'
  | 'pricing_minutes_tier_changed'
  | 'pricing_tier_ceiling_reached'
  | 'pricing_table_expanded'
  | 'pricing_row_viewed'
  | 'pricing_faq_opened'
  | 'pricing_cta_clicked'

/** Páginas de produto (/roleplay e /coaching-de-campo) e a home. O param `page` distingue as três. */
export type ProdutoEvent =
  | 'produto_cta_demo_click'
  | 'produto_cta_trial_click'
  | 'produto_cta_consulta_click'
  | 'produto_feedback_tab_view'
  | 'produto_use_case_view'
  | 'produto_faq_open'
  | 'produto_section_view'

export type AnalyticsEvent = PricingEvent | ProdutoEvent

export type ProdutoPage = 'home' | 'home_2' | 'roleplay' | 'coaching_campo'

/** GA4 e, quando carregado, PostHog (mesmo nome de evento nos dois). */
export function track(event: AnalyticsEvent, params?: Record<string, string | number | boolean>) {
  if (typeof window === 'undefined') return
  // Revisão interna de status não pode sujar o GA4.
  if (isStatusReviewActive()) return
  window.gtag?.('event', event, params)
  window.posthog?.capture?.(event, params)
}

export type LeadForm = 'demonstracao' | 'consulta' | 'funil' | 'teste_gratis'

/**
 * Lead enviado com sucesso. Só PostHog: o GA4 segue com os eventos de sempre.
 * Com e-mail e consentimento de análise, o visitante vira pessoa no PostHog e a
 * origem da sessão (referrer, UTM, página de entrada) fica ligada a quem se
 * cadastrou. Sem consentimento, o evento sai sem cookie e sem e-mail: o lead
 * chega do mesmo jeito pelo formulário.
 */
export function trackLead(form: LeadForm, lead?: {email?: string; name?: string}) {
  if (typeof window === 'undefined' || isStatusReviewActive()) return
  const email = lead?.email?.trim().toLowerCase()
  if (email && getConsent()?.analise) window.posthog?.identify?.(email, {email, name: lead?.name})
  window.posthog?.capture?.('lead_submitted', {form})
}

export type ConsentAction = 'aceitar' | 'rejeitar' | 'personalizar'

/**
 * Escolha feita no banner de cookies, para medir a taxa de aceite. Sai antes de
 * os scripts aplicarem a escolha, então para quem recusa vai sem cookie.
 */
export function trackConsent(
  action: ConsentAction,
  choice: {analise: boolean; marketing: boolean},
) {
  if (typeof window === 'undefined' || isStatusReviewActive()) return
  const params = {action, analise: choice.analise, marketing: choice.marketing}
  window.gtag?.('event', 'consent_choice', params)
  window.posthog?.capture?.('consent_choice', params)
}
