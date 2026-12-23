'use client'

import {useEffect, useRef, useState} from 'react'
import CtaButton from '@/components/ui/CtaButton'
import Logo from '@/components/ui/Logo'
import {BRAND} from '@/lib/brand'

/**
 * Header fixo = só a navbar (64px).
 * Renderizado FORA do #smooth-content para não ser transformado pelo ScrollSmoother.
 *
 * O logotipo tem wordmark branco, então a navbar é sempre "escura": transparente
 * sobre a hero escura no topo e com vidro grafite depois de rolar, para o logo
 * continuar legível sobre as seções claras.
 */
export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [navHidden, setNavHidden] = useState(false)
  const lastY = useRef(0)

  useEffect(() => {
    lastY.current = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 24)
      // direção: descendo além de 80px esconde a navbar; subindo (ou perto do topo) mostra
      if (y < 80) {
        setNavHidden(false)
      } else if (y > lastY.current + 4) {
        setNavHidden(true)
      } else if (y < lastY.current - 4) {
        setNavHidden(false)
      }
      lastY.current = y
    }
    onScroll()
    window.addEventListener('scroll', onScroll, {passive: true})
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    // Esconde ao descer (sai inteira por cima da tela), reaparece ao subir.
    // Escondida não recebe cliques; se receber foco pelo teclado, volta a aparecer.
    <header
      className={`fixed inset-x-0 top-0 z-50 border-b transition-[translate,background-color,border-color] duration-300 has-[:focus-visible]:pointer-events-auto has-[:focus-visible]:translate-y-0 ${
        navHidden ? 'pointer-events-none -translate-y-full' : 'translate-y-0'
      } ${
        scrolled
          ? 'border-white/10 bg-night/85 backdrop-blur-md'
          : 'border-transparent bg-transparent'
      }`}
    >
      <div className="container grid h-16 grid-cols-[1fr_auto_1fr] items-center">
        <a
          href="#top"
          aria-label={BRAND}
          className="col-start-1 justify-self-start"
        >
          <Logo className="h-6 sm:h-7" />
        </a>

        <nav className="col-start-2 hidden items-center justify-self-center gap-1 md:flex">
          {[
            {label: 'O app', href: '#app'},
            {label: 'Como funciona', href: '#etapas'},
            {label: 'Para quem', href: '#para-quem'},
            {label: 'FAQ', href: '#faq'},
          ].map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="rounded-lg px-3 py-2 text-sm font-medium text-white/80 transition-colors hover:bg-white/10 hover:text-white"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <CtaButton className="col-start-3 !h-10 !px-3 !text-[13px] justify-self-end whitespace-nowrap sm:!px-5 sm:!text-sm">
          Agendar demonstração
        </CtaButton>
      </div>
    </header>
  )
}
