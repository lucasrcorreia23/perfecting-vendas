'use client'

import type {RefObject} from 'react'

import {ScrollTrigger, gsap, useGSAP} from '@/lib/gsap'
import {MQ_DESKTOP, MQ_REDUCED} from '@/lib/motion'

export type SectionMotionCtx = {
  gsap: typeof gsap
  ScrollTrigger: typeof ScrollTrigger
  scope: HTMLElement
  q: gsap.utils.SelectorFunc
  desktop: boolean
}

/** Pode devolver uma limpeza para o que o revert do GSAP não desfaz (texto, atributos). */
type SectionMotionFn = (ctx: SectionMotionCtx) => void | (() => void)

type SectionMotionOptions = {
  /** entrada única: roda em qualquer largura, desde que sem redução de movimento */
  reveal?: SectionMotionFn
  /** scrubs e parallax: só a partir de 768 px */
  scrub?: SectionMotionFn
  deps?: unknown[]
}

/** Motion das seções sem pin, com matchMedia e limpeza pelo contexto do useGSAP. */
export function useSectionMotion(
  scope: RefObject<HTMLElement | null> | string,
  {reveal, scrub, deps = []}: SectionMotionOptions,
) {
  useGSAP(
    () => {
      const el =
        typeof scope === 'string' ? document.querySelector<HTMLElement>(scope) : scope.current
      if (!el) return

      const q = gsap.utils.selector(el)
      const mm = gsap.matchMedia()
      mm.add({desktop: MQ_DESKTOP, reduce: MQ_REDUCED}, (context) => {
        const {desktop, reduce} = context.conditions as {desktop: boolean; reduce: boolean}
        if (reduce) return
        const ctx: SectionMotionCtx = {gsap, ScrollTrigger, scope: el, q, desktop}
        const cleanups = [reveal?.(ctx), desktop ? scrub?.(ctx) : undefined]
        return () => cleanups.forEach((cleanup) => cleanup?.())
      })
    },
    {
      scope: typeof scope === 'string' ? undefined : scope,
      dependencies: deps,
      revertOnUpdate: true,
    },
  )
}
