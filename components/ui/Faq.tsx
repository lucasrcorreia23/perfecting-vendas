'use client'

import {track, type ProdutoPage} from '@/lib/analytics'

export type FaqEntry = {id: string; question: string; answer: string}

type FaqProps = {
  items: FaqEntry[]
  /** emite o schema FAQPage a partir do mesmo array que renderiza */
  jsonLd?: boolean
  /** id do item aberto no carregamento; sem valor, todos fechados */
  defaultOpenId?: string
  /** quando informado, cada abertura dispara produto_faq_open */
  analyticsPage?: ProdutoPage
  /** superfície escura */
  tone?: 'light' | 'dark'
  /** 'cards': a linguagem da home (cartões de 24px como os do Como funciona; o aberto vira laranja AA com texto branco) */
  variant?: 'default' | 'cards'
  className?: string
}

/**
 * Accordion com <details>/<summary>: acessível por padrão (teclado, leitor de
 * tela, estado nativo), conteúdo sempre no HTML (indexável) e `name` para abrir
 * um item por vez nos navegadores que suportam o accordion nativo.
 */
export default function Faq({
  items,
  jsonLd = false,
  defaultOpenId,
  analyticsPage,
  tone = 'light',
  variant = 'default',
  className = '',
}: FaqProps) {
  const dark = tone === 'dark'
  const schema = jsonLd
    ? {
        '@context': 'https://schema.org',
        '@type': 'FAQPage',
        'mainEntity': items.map((item) => ({
          '@type': 'Question',
          'name': item.question,
          'acceptedAnswer': {'@type': 'Answer', 'text': item.answer},
        })),
      }
    : null

  if (variant === 'cards') {
    return (
      <div className={`flex flex-col gap-3 ${className}`}>
        {schema && (
          <script
            type="application/ld+json"
            dangerouslySetInnerHTML={{__html: JSON.stringify(schema)}}
          />
        )}
        {items.map((item, i) => (
          <details
            key={item.id}
            name="faq"
            open={item.id === defaultOpenId || undefined}
            onToggle={(e) => {
              if (analyticsPage && (e.currentTarget as HTMLDetailsElement).open) {
                track('produto_faq_open', {question_id: item.id, page: analyticsPage})
              }
            }}
            className="faq-details faq-card group rounded-[16px] bg-white text-parchment-text transition-colors duration-300 hover:bg-white/70 open:bg-blaze-aa open:text-white md:rounded-[24px]"
          >
            <summary className="flex cursor-pointer list-none items-center gap-4 rounded-[16px] px-5 py-5 text-left outline-none focus-visible:ring-2 focus-visible:ring-[#f2622a]/60 md:gap-6 md:rounded-[24px] md:px-7 md:py-6 [&::-webkit-details-marker]:hidden">
              <span className="w-7 shrink-0 text-[15px] leading-none font-medium tabular-nums opacity-50 group-open:opacity-80 md:text-[17px]">
                {String(i + 1).padStart(2, '0')}
              </span>
              <span className="flex-1 text-[17px] leading-snug font-semibold tracking-[-0.01em] md:text-[20px]">
                {item.question}
              </span>
              <span
                aria-hidden
                className="relative grid size-10 shrink-0 place-items-center rounded-full bg-night text-white transition-colors duration-300 group-open:bg-white group-open:text-[#c2410c] md:size-11"
              >
                <span className="absolute left-1/2 top-1/2 h-[2px] w-4 -translate-1/2 rounded-full bg-current" />
                <span className="faq-icon-v absolute left-1/2 top-1/2 h-4 w-[2px] -translate-1/2 rounded-full bg-current" />
              </span>
            </summary>
            <p className="max-w-[64ch] px-5 pb-6 pl-16 text-[15px] leading-relaxed whitespace-pre-line text-white/90 md:px-7 md:pb-8 md:pl-20 md:text-[17px]">
              {item.answer}
            </p>
          </details>
        ))}
      </div>
    )
  }

  return (
    <div className={`flex flex-col gap-3 ${className}`}>
      {schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{__html: JSON.stringify(schema)}}
        />
      )}
      {items.map((item) => (
        <details
          key={item.id}
          name="faq"
          open={item.id === defaultOpenId || undefined}
          onToggle={(e) => {
            if (analyticsPage && (e.currentTarget as HTMLDetailsElement).open) {
              track('produto_faq_open', {question_id: item.id, page: analyticsPage})
            }
          }}
          className={`faq-details group rounded-panel border transition-colors duration-300 ${
            dark
              ? 'border-night-border bg-night-soft open:bg-night-raised'
              : 'border-black/10 bg-white open:border-black/16'
          }`}
        >
          <summary
            className={`flex cursor-pointer list-none items-center justify-between gap-4 px-6 py-5 text-left text-[15px] font-medium leading-snug outline-none [&::-webkit-details-marker]:hidden focus-visible:ring-2 focus-visible:ring-primary/40 rounded-panel ${
              dark ? 'text-night-text' : 'text-parchment-text'
            }`}
          >
            <span>{item.question}</span>
            <span
              aria-hidden
              className={`relative block h-4 w-4 shrink-0 ${dark ? 'text-primary-glow' : 'text-primary'}`}
            >
              <span className="absolute left-0 top-1/2 h-px w-4 -translate-y-1/2 bg-current" />
              <span className="faq-icon-v absolute left-1/2 top-0 h-4 w-px -translate-x-1/2 bg-current" />
            </span>
          </summary>
          <p
            className={`max-w-[72ch] px-6 pb-6 text-[15px] font-light leading-relaxed whitespace-pre-line ${dark ? 'text-night-muted' : 'text-parchment-text/80'}`}
          >
            {item.answer}
          </p>
        </details>
      ))}
    </div>
  )
}
