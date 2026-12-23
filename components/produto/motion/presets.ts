import {DURATION} from '@/lib/motion'
import type {SectionMotionCtx} from './useSectionMotion'

/**
 * Entrada única de um grupo de elementos.
 *
 * O `clearProps` no fim é obrigatório: um `translateY(0)` residual cria
 * containing block e quebra o `position: fixed` de qualquer pin abaixo.
 */
export function revealOnce(
  ctx: SectionMotionCtx,
  targets: string,
  opts: {y?: number; stagger?: number; start?: string} = {},
) {
  const {y = 24, stagger = 0.08, start = 'top 80%'} = opts
  const els = ctx.q(targets)
  if (!els.length) return

  ctx.gsap.set(els, {autoAlpha: 0, y})
  ctx.ScrollTrigger.create({
    trigger: ctx.scope,
    start,
    once: true,
    onEnter: () =>
      ctx.gsap.to(els, {
        autoAlpha: 1,
        y: 0,
        duration: DURATION.slow,
        stagger,
        ease: 'brand',
        clearProps: 'transform',
      }),
  })
}

/** Contador numérico. Escreve textContent, então o elemento precisa de largura fixa. */
export function counter(
  ctx: SectionMotionCtx,
  el: HTMLElement,
  to: number,
  format: (value: number) => string = (value) => String(Math.round(value)),
) {
  const obj = {value: 0}
  return ctx.gsap.to(obj, {
    value: to,
    duration: 1.2,
    ease: 'power2.out',
    onUpdate: () => {
      el.textContent = format(obj.value)
    },
  })
}
