'use client'

import {usePathname} from 'next/navigation'

import FooterHeadline from './FooterHeadline'
import {footerCopy} from './footer-copy'

/** O título do rodapé muda com a rota: cada página de produto fecha com a sua frase. */
export default function FooterTitle() {
  const pathname = usePathname() ?? '/'
  return <FooterHeadline text={footerCopy.titleByPath[pathname] ?? footerCopy.title} />
}
