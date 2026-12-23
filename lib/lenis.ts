import type Lenis from 'lenis'
import {MQ_REDUCED} from '@/lib/motion'

type Listener = (lenis: Lenis | null) => void

let instance: Lenis | null = null
let externalDriver = false
let rafId = 0
const listeners = new Set<Listener>()

export function getLenis(): Lenis | null {
  return instance
}

/** Notifica com o valor atual e a cada criação ou destruição da instância. */
export function subscribeLenis(fn: Listener): () => void {
  listeners.add(fn)
  fn(instance)
  return () => {
    listeners.delete(fn)
  }
}

export function setLenis(next: Lenis | null) {
  if (instance === next) return
  stopOwnRaf()
  instance = next
  if (instance && !externalDriver) startOwnRaf()
  listeners.forEach((fn) => fn(instance))
}

/**
 * O ticker do GSAP assume o raf quando a camada de motion carrega, para o
 * ScrollTrigger e o Lenis atualizarem no mesmo frame.
 */
export function setExternalRafDriver(on: boolean) {
  externalDriver = on
  if (on) stopOwnRaf()
  else if (instance) startOwnRaf()
}

function startOwnRaf() {
  if (rafId) return
  const loop = (time: number) => {
    instance?.raf(time)
    rafId = requestAnimationFrame(loop)
  }
  rafId = requestAnimationFrame(loop)
}

function stopOwnRaf() {
  if (!rafId) return
  cancelAnimationFrame(rafId)
  rafId = 0
}

/** Único ponto do site para ouvir scroll: Lenis quando ativo, evento nativo quando não. */
export function subscribeScroll(cb: (y: number) => void): () => void {
  let off: (() => void) | undefined
  const unsub = subscribeLenis((lenis) => {
    off?.()
    if (lenis) {
      off = lenis.on('scroll', (l: Lenis) => cb(l.scroll))
    } else {
      const handler = () => cb(window.scrollY)
      window.addEventListener('scroll', handler, {passive: true})
      off = () => window.removeEventListener('scroll', handler)
    }
    cb(lenis?.scroll ?? window.scrollY)
  })
  return () => {
    off?.()
    unsub()
  }
}

export function currentScrollY(): number {
  return instance?.scroll ?? window.scrollY
}

export function scrollToY(y: number, opts: {immediate?: boolean; duration?: number} = {}) {
  if (instance) {
    instance.scrollTo(y, {
      immediate: opts.immediate,
      duration: opts.duration,
      programmatic: true,
      force: true,
    })
    return
  }
  const reduce = window.matchMedia(MQ_REDUCED).matches
  window.scrollTo({top: y, behavior: opts.immediate || reduce ? 'auto' : 'smooth'})
}
