import {currentScrollY, scrollToY} from '@/lib/lenis'
import {getMotionLib} from '@/lib/motion-registry'

export function getHeaderOffset(): number {
  const raw = getComputedStyle(document.documentElement).getPropertyValue('--header-h')
  const value = parseFloat(raw)
  return Number.isFinite(value) ? value : 64
}

/**
 * Posição de scroll do início de uma seção, já descontando o header.
 *
 * Quando a seção está fixada, o elemento está em `position: fixed` e o
 * `getBoundingClientRect` mentiria, por isso o `start` do ScrollTrigger tem
 * prioridade sobre a medição do DOM.
 */
export function resolveAnchorY(id: string): number | null {
  const trigger = getMotionLib()?.ScrollTrigger.getById(id)
  if (trigger) return trigger.start
  const el = document.getElementById(id)
  if (!el) return null
  return el.getBoundingClientRect().top + currentScrollY() - getHeaderOffset()
}

export function scrollToAnchor(hash: string, opts: {immediate?: boolean} = {}): boolean {
  const y = resolveAnchorY(hash.replace(/^#/, ''))
  if (y == null) return false
  scrollToY(Math.max(0, y), opts)
  return true
}
