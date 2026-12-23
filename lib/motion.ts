/**
 * Tokens de movimento. Sem import de gsap: este arquivo entra no bundle
 * principal e é lido também por componentes que não carregam a lib.
 */
export const MOTION_BREAKPOINT = 768

export const MQ_DESKTOP = `(min-width: ${MOTION_BREAKPOINT}px)`
export const MQ_REDUCED = '(prefers-reduced-motion: reduce)'
export const MQ_MOTION_OK = '(prefers-reduced-motion: no-preference)'
/** Lenis, pins e scrubs só existem aqui: desktop e sem redução de movimento. */
export const MQ_SCROLL_STORY = `${MQ_DESKTOP} and ${MQ_MOTION_OK}`

export const EASE_CSS = 'cubic-bezier(0.16, 1, 0.3, 1)'
/** Mesmo easing no formato que o CustomEase aceita. */
export const EASE_BEZIER = '0.16,1,0.3,1'

/** Durações em segundos (GSAP). */
export const DURATION = {fast: 0.2, base: 0.4, slow: 0.7} as const
export const DURATION_MS = {fast: 200, base: 400, slow: 700} as const
