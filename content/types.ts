import {siteFlags} from '@/config/site-flags'

/** Status de cada item de conteúdo, seguindo o inventário de produto. */
export type FeatureStatus = 'prod' | 'homolog' | 'backstage' | 'planned'

export type Fallback = {title: string; body: string}

export type ContentItem = {
  id: string
  title: string
  body: string
  status: FeatureStatus
  /** versão em produção, usada quando showHomologFeatures está desligado */
  fallback?: Fallback
}

export type FaqItem = {
  id: string
  question: string
  answer: string
  /** `homolog` quando parte da resposta depende de feature homolog */
  status?: FeatureStatus
  /** resposta sem a parte homolog */
  answerFallback?: string
}

/** Um item aparece quando não é homolog, ou quando a flag de homolog está ligada. */
export function isVisible(status: FeatureStatus): boolean {
  return status !== 'homolog' || siteFlags.showHomologFeatures
}

/**
 * Aplica showHomologFeatures a uma lista: itens homolog viram o fallback (com
 * status prod) ou somem. Itens prod, backstage e planned passam intactos.
 */
export function resolveItems<T extends ContentItem>(items: readonly T[]): T[] {
  return items.flatMap((item) => {
    if (isVisible(item.status)) return [item]
    if (item.fallback)
      return [
        {...item, title: item.fallback.title, body: item.fallback.body, status: 'prod' as const},
      ]
    return []
  })
}

export function resolveFaq(items: readonly FaqItem[]): FaqItem[] {
  return items.map((item) => {
    if (item.status !== 'homolog' || siteFlags.showHomologFeatures) return item
    return {...item, answer: item.answerFallback ?? item.answer, status: 'prod'}
  })
}
