'use client'

import type {ReactNode} from 'react'

import {openWhatsAppModal} from '@/components/layout/WhatsAppModal'
import {track, type ProdutoPage} from '@/lib/analytics'

type DemoCtaProps = {
  /** onde o CTA está: header, hero, footer... */
  location: string
  page?: ProdutoPage
  className?: string
  children?: ReactNode
  onClick?: () => void
}

/**
 * "Agendar demonstração": o único CTA desta página. Abre o modal de
 * demonstração (WhatsAppModal, renderizado uma vez no layout) e registra o clique.
 */
export default function DemoCta({
  location,
  page,
  className = '',
  children = 'Agendar demonstração',
  onClick,
}: DemoCtaProps) {
  return (
    <button
      type="button"
      className={className}
      onClick={() => {
        track('produto_cta_demo_click', {location, ...(page ? {page} : {})})
        onClick?.()
        openWhatsAppModal()
      }}
    >
      {children}
    </button>
  )
}
