import type {ReactNode} from 'react'

import Faq, {type FaqEntry} from '@/components/ui/Faq'
import type {ProdutoPage} from '@/lib/analytics'

/**
 * FAQ de página, na ordem das objeções de compra. Dois arranjos: 'centered'
 * (home: título no centro e as perguntas numa coluna central) e 'split' (páginas
 * de produto: título parado à esquerda, perguntas à direita).
 */
export default function FaqSection({
  title,
  items,
  page,
  layout = 'split',
  jsonLd = true,
  className = 'bg-parchment',
  heading,
  variant = 'default',
}: {
  title: string
  items: FaqEntry[]
  page?: ProdutoPage
  layout?: 'centered' | 'split'
  /** schema FAQPage; desligado enquanto as respostas tiverem número de exemplo */
  jsonLd?: boolean
  className?: string
  /** título no lugar do h2 padrão (ex.: o GiantTitle da home); só no arranjo 'centered' */
  heading?: ReactNode
  /** 'cards': cartões grandes, o aberto no laranja AA (home na linguagem da Rilla) */
  variant?: 'default' | 'cards'
}) {
  const faq = (
    <Faq
      items={items}
      jsonLd={jsonLd}
      defaultOpenId={items[0].id}
      analyticsPage={page}
      variant={variant}
    />
  )
  return (
    <section id="faq" className={`scroll-mt-16 ${className}`}>
      {layout === 'centered' ? (
        <div className="container pt-12 pb-20 lg:pt-16 lg:pb-32">
          {heading ?? (
            <h2 className="text-display-sm text-display-tier3 mb-12 text-center lg:mb-16 leading-[1.12] text-balance text-parchment-text">
              {title}
            </h2>
          )}
          <div className={`mx-auto ${variant === 'cards' ? 'max-w-[880px]' : 'max-w-[760px]'}`}>
            {faq}
          </div>
        </div>
      ) : (
        <div className="container grid gap-10 pt-12 pb-20 lg:grid-cols-12 lg:gap-8 lg:pt-16 lg:pb-32">
          <h2 className="text-display-sm text-display-tier4 self-start leading-[1.12] text-balance text-parchment-text lg:sticky lg:top-28 lg:col-span-4">
            {title}
          </h2>
          <div className="lg:col-span-7 lg:col-start-6">{faq}</div>
        </div>
      )}
    </section>
  )
}
