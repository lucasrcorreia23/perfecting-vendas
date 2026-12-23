'use client'

import {useEffect} from 'react'

import {ScrollTrigger, attachScrollTrigger} from '@/lib/gsap'
import {requestScrollTriggerRefresh} from '@/lib/motion-registry'
import {scrollToAnchor} from '@/lib/scroll-anchors'

/**
 * Liga a camada de motion uma vez por página: ponte Lenis e ScrollTrigger,
 * refresh depois que as fontes carregam e observação de mudança de altura.
 */
export default function MotionRuntime() {
  useEffect(() => {
    const detach = attachScrollTrigger()
    let alive = true

    // As fontes são display:swap e mudam a altura do texto ao trocar.
    document.fonts.ready.then(() => {
      if (!alive) return
      ScrollTrigger.refresh()
      // Com pins criados, a posição do hash muda: corrige para o início certo.
      if (window.location.hash) scrollToAnchor(window.location.hash, {immediate: true})
    })

    const main = document.querySelector('main')
    let lastHeight = main?.scrollHeight ?? 0
    const observer = new ResizeObserver(() => {
      const height = main?.scrollHeight ?? 0
      // Guard de altura: sem ele o refresh redimensiona o pin-spacer e reentra em loop.
      if (height === lastHeight) return
      lastHeight = height
      requestScrollTriggerRefresh()
    })
    if (main) observer.observe(main)

    return () => {
      alive = false
      observer.disconnect()
      detach()
    }
  }, [])

  return null
}
