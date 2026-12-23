'use client'

import {counter, revealOnce} from '@/components/produto/motion/presets'
import {useSectionMotion} from '@/components/produto/motion/useSectionMotion'

/**
 * Gestor: revelação única ao entrar na tela. Os KPIs contam, o traço do radar
 * cresce e as barras dos cenários preenchem. Acontece uma vez.
 */
export default function ManagerMotion({scope}: {scope: string}) {
  useSectionMotion(scope, {
    reveal: (ctx) => {
      revealOnce(ctx, '[data-manager-item]', {y: 16, stagger: 0.06})

      const kpis = ctx.q('[data-kpi-value]') as HTMLElement[]
      const radar = ctx.q('[data-radar-shape]')
      const bars = ctx.q('[data-scenario-bar]')

      if (radar.length) ctx.gsap.set(radar, {transformOrigin: '50% 50%', scale: 0.6, autoAlpha: 0})
      if (bars.length) ctx.gsap.set(bars, {transformOrigin: 'left center', scaleX: 0})

      ctx.ScrollTrigger.create({
        trigger: ctx.scope,
        start: 'top 70%',
        once: true,
        onEnter: () => {
          for (const el of kpis) {
            const target = Number(el.dataset.kpiValue ?? '0')
            if (Number.isFinite(target)) counter(ctx, el, target)
          }
          if (radar.length) ctx.gsap.to(radar, {scale: 1, autoAlpha: 1, duration: 0.8})
          if (bars.length)
            ctx.gsap.to(bars, {scaleX: 1, duration: 0.7, stagger: 0.08, clearProps: 'transform'})
        },
      })
    },
    deps: [scope],
  })
  return null
}
