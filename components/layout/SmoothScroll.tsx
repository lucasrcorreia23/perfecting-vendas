'use client'

import {usePathname} from 'next/navigation'
import {useEffect, useLayoutEffect, useRef} from 'react'
import Lenis from 'lenis'

import {getLenis, setLenis} from '@/lib/lenis'
import {MQ_SCROLL_STORY} from '@/lib/motion'
import {scrollToAnchor} from '@/lib/scroll-anchors'

/** Rotas com scroll nativo: sticky + IntersectionObserver em vez de pin. */
const NATIVE_SCROLL_ROUTES = ['/roleplay', '/coaching-de-campo']

function wantsNativeScroll(pathname: string | null): boolean {
  return NATIVE_SCROLL_ROUTES.some((route) => pathname === route || pathname?.startsWith(`${route}/`))
}

/**
 * Lenis para scroll suave e navegação por âncoras na mesma página.
 *
 * Só existe no desktop e sem redução de movimento. Fica fora das páginas de
 * produto: lá o "Como funciona" é `position: sticky` com IntersectionObserver
 * e o scroll nativo é o mais previsível. A instância é publicada em
 * `lib/lenis` para o ScrollTrigger e a navbar assinarem; sem ela, os dois caem
 * no scroll nativo.
 *
 * `<Link href="/#secao">` do Next faz salto instantâneo porque a navegação
 * vence o Lenis, então o clique é interceptado na fase de captura.
 */
export default function SmoothScroll() {
  const pathname = usePathname()
  const native = wantsNativeScroll(pathname)

  useEffect(() => {
    const mq = window.matchMedia(MQ_SCROLL_STORY)

    const sync = () => {
      if (mq.matches && !native) {
        if (getLenis()) return
        setLenis(
          new Lenis({
            // o raf é dirigido pelo store, ou pelo ticker do GSAP quando ele carrega
            autoRaf: false,
            duration: 1.15,
            easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
            touchMultiplier: 1.5,
          }),
        )
      } else {
        getLenis()?.destroy()
        setLenis(null)
      }
    }
    sync()
    mq.addEventListener('change', sync)

    return () => {
      mq.removeEventListener('change', sync)
      getLenis()?.destroy()
      setLenis(null)
    }
  }, [native])

  useEffect(() => {
    const onAnchorClickCapture = (e: MouseEvent) => {
      if (e.defaultPrevented) return
      if (e.button !== 0) return
      if (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return

      const anchor = (e.target as Element | null)?.closest?.('a[href]') as HTMLAnchorElement | null
      if (!anchor?.href) return

      let url: URL
      try {
        url = new URL(anchor.href)
      } catch {
        return
      }

      const current = new URL(window.location.href)
      if (url.pathname !== current.pathname || !url.hash) return
      if (!scrollToAnchor(url.hash)) return

      e.preventDefault()
      window.history.pushState(null, '', `${url.pathname}${url.search}${url.hash}`)
    }

    document.addEventListener('click', onAnchorClickCapture, true)

    return () => {
      document.removeEventListener('click', onAnchorClickCapture, true)
    }
  }, [])

  // Troca de rota volta ao topo. Não roda no primeiro mount (o browser já
  // posicionou por hash ou restauração) nem quando há hash na URL.
  const firstMount = useRef(true)
  useLayoutEffect(() => {
    if (firstMount.current) {
      firstMount.current = false
      return
    }
    if (window.location.hash) return
    const lenis = getLenis()
    if (lenis) lenis.scrollTo(0, {immediate: true, force: true})
    else window.scrollTo(0, 0)
  }, [pathname])

  return null
}
