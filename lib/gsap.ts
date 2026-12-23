import gsap from 'gsap'
import {ScrollTrigger} from 'gsap/ScrollTrigger'
import {CustomEase} from 'gsap/CustomEase'
import {useGSAP} from '@gsap/react'

import {getLenis, setExternalRafDriver, subscribeLenis} from '@/lib/lenis'
import {DURATION, EASE_BEZIER} from '@/lib/motion'
import {setMotionLib} from '@/lib/motion-registry'

/**
 * Único arquivo que importa o GSAP. É alcançado apenas por chunks carregados
 * com `ssr: false`, então nunca avalia no servidor.
 */
gsap.registerPlugin(ScrollTrigger, CustomEase, useGSAP)
CustomEase.create('brand', EASE_BEZIER)
gsap.defaults({ease: 'brand', duration: DURATION.base})
ScrollTrigger.config({ignoreMobileResize: true})

setMotionLib({gsap, ScrollTrigger})

/**
 * Liga o Lenis ao ScrollTrigger: o ticker do GSAP passa a dirigir o raf e cada
 * scroll do Lenis atualiza os triggers no mesmo frame. Sem scrollerProxy,
 * porque o Lenis rola a window nativamente, e é isso que mantém roda, teclado
 * e barra de rolagem funcionando.
 */
export function attachScrollTrigger(): () => void {
  const tick = (time: number) => {
    // O ticker entrega segundos; o Lenis espera milissegundos.
    getLenis()?.raf(time * 1000)
  }
  gsap.ticker.add(tick)
  // Sem compensação de frame perdido: ela faz o pin saltar.
  gsap.ticker.lagSmoothing(0)
  setExternalRafDriver(true)

  let offScroll: (() => void) | undefined
  const unsub = subscribeLenis((lenis) => {
    offScroll?.()
    offScroll = lenis?.on('scroll', ScrollTrigger.update)
    ScrollTrigger.refresh()
  })

  return () => {
    offScroll?.()
    unsub()
    gsap.ticker.remove(tick)
    gsap.ticker.lagSmoothing(500, 33)
    setExternalRafDriver(false)
  }
}

export {gsap, ScrollTrigger, useGSAP}
