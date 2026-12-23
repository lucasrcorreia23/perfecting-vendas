'use client'

import dynamic from 'next/dynamic'
import {usePathname} from 'next/navigation'

import {useScrollStoryEnabled} from '@/lib/use-media-query'

const FooterMotion = dynamic(() => import('./FooterMotion'), {ssr: false})

/**
 * Carrega o motion do rodapé só no desktop, sem redução de movimento. Abaixo
 * disso o rodapé fica no estado final e o GSAP nem é baixado.
 */
export default function FooterMotionGate() {
  const enabled = useScrollStoryEnabled()
  // O título muda com a rota: remontar o motion faz o GSAP pegar as letras novas.
  const pathname = usePathname()
  return enabled ? <FooterMotion key={pathname} /> : null
}
