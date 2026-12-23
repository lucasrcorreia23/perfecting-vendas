'use client'

import {useState, useEffect, useRef} from 'react'
import {usePathname} from 'next/navigation'
import {currentScrollY, subscribeScroll} from '@/lib/lenis'

/** Movimento mínimo, em px, para trocar a direção (ignora o tremor do trackpad). */
const DIRECTION_TOLERANCE = 4

export default function NavbarWrapper({
  children,
  transparent,
}: {
  children: React.ReactNode
  transparent?: boolean
}) {
  const [scrolled, setScrolled] = useState(false)
  const [hidden, setHidden] = useState(false)
  // Superfície sob o header: escura quando uma seção marcada com
  // data-nav-surface="dark" cobre o meio da altura do header. Nulo até a
  // primeira medição, para o CSS cair no data-nav-tone da página.
  const [onDark, setOnDark] = useState<boolean | null>(null)
  // Matiz da superfície escura (data-nav-tint), ex.: 'brand' no hero azul da home
  const [tint, setTint] = useState<string | null>(null)
  const headerRef = useRef<HTMLDivElement>(null)
  const pathname = usePathname()

  useEffect(() => {
    if (!transparent) {
      queueMicrotask(() => setScrolled(true))
      return
    }
    // Fonte única de scroll: Lenis quando ativo, evento nativo quando não.
    return subscribeScroll((y) => setScrolled(y > 40))
  }, [transparent])

  // O tom do header segue a superfície que está atrás dele, não a posição do
  // scroll. Lê os retângulos direto (o y do scroll só dispara a medição).
  useEffect(() => {
    let frame = 0
    const measure = () => {
      frame = 0
      const header = headerRef.current
      if (!header) return
      // offsetHeight ignora o translate, então vale mesmo com o header escondido
      const mid = header.offsetHeight / 2
      const surfaces = document.querySelectorAll('[data-nav-surface="dark"]')
      let dark = false
      let surfaceTint: string | null = null
      for (const el of surfaces) {
        const r = el.getBoundingClientRect()
        if (r.top <= mid && r.bottom > mid) {
          dark = true
          surfaceTint = (el as HTMLElement).dataset.navTint ?? null
          break
        }
      }
      setOnDark(dark)
      setTint(surfaceTint)
    }
    const schedule = () => {
      if (!frame) frame = requestAnimationFrame(measure)
    }

    const unsubscribe = subscribeScroll(() => schedule())
    window.addEventListener('resize', schedule)
    const observer = new ResizeObserver(schedule)
    observer.observe(document.body)

    return () => {
      if (frame) cancelAnimationFrame(frame)
      unsubscribe()
      window.removeEventListener('resize', schedule)
      observer.disconnect()
    }
  }, [pathname])

  // Na primeira tela da hero o header fica sempre visível. Dali em diante, some ao
  // rolar para baixo e volta ao rolar para cima. A hero é a primeira seção da página,
  // então a medição refaz a cada troca de rota (o header persiste entre rotas).
  useEffect(() => {
    const hero = document.querySelector('main section')
    let heroEnd = window.innerHeight
    const measure = () => {
      // No máximo uma tela: a janela do hero da home leva também o "Como funciona" e
      // passa de duas telas; sem o teto, o header ficaria parado por todo esse trecho.
      if (hero) heroEnd = Math.min(hero.getBoundingClientRect().bottom + currentScrollY(), window.innerHeight)
    }
    measure()
    const observer = hero ? new ResizeObserver(measure) : null
    if (hero) observer?.observe(hero)

    let lastY: number | null = null
    const unsubscribe = subscribeScroll((y) => {
      if (lastY === null) lastY = y
      if (y <= heroEnd) {
        lastY = y
        setHidden(false)
        return
      }
      const delta = y - lastY
      if (Math.abs(delta) < DIRECTION_TOLERANCE) return
      lastY = y
      setHidden(delta > 0)
    })

    return () => {
      observer?.disconnect()
      unsubscribe()
    }
  }, [pathname])

  return (
    <div
      ref={headerRef}
      data-site-header
      data-scrolled={scrolled}
      data-on-dark={onDark ?? undefined}
      data-nav-tint={tint ?? undefined}
      data-hidden={hidden}
      // Foco pelo teclado num header escondido traz ele de volta
      onFocusCapture={() => setHidden(false)}
      className={`nav-glass fixed top-0 left-0 right-0 z-50 h-(--header-h) transition-transform duration-300 motion-reduce:transition-none ${
        hidden ? '-translate-y-full' : 'translate-y-0'
      }`}
    >
      {children}
    </div>
  )
}
