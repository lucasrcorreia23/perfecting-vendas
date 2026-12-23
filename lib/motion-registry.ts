import type {gsap as GsapNamespace} from 'gsap'
import type {ScrollTrigger as ScrollTriggerType} from 'gsap/ScrollTrigger'

export type MotionLib = {gsap: typeof GsapNamespace; ScrollTrigger: typeof ScrollTriggerType}

let lib: MotionLib | null = null
let timer = 0

/**
 * Registro do GSAP sem import de runtime: `lib/scroll-anchors` e o índice de
 * seções precisam saber se há pins, mas não podem puxar o chunk da lib.
 */
export function setMotionLib(next: MotionLib) {
  lib = next
}

export function getMotionLib(): MotionLib | null {
  return lib
}

/** Refresh com debounce, chamado por load de imagem, resize e montagem de seções. */
export function requestScrollTriggerRefresh(delay = 120) {
  if (!lib) return
  clearTimeout(timer)
  timer = window.setTimeout(() => lib?.ScrollTrigger.refresh(), delay)
}
