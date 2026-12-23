/**
 * Flags de exibição das páginas de produto (/roleplay e /coaching-de-campo).
 * Constantes de build: mudar aqui e fazer deploy. Sem lógica de runtime além
 * do `?status=1` (ver lib/status-review.ts).
 */
export const siteFlags = {
  /** false: itens `homolog` usam o fallback em produção ou somem sem deixar buraco */
  showHomologFeatures: true,
  /** badges de status para revisão interna; também liga com ?status=1 fora de produção */
  showStatusReview: false,
  /** false: sem scrubs no rodapé (build-time) */
  enableScrollStory: process.env.NEXT_PUBLIC_ENABLE_SCROLL_STORY !== 'false',
} as const
