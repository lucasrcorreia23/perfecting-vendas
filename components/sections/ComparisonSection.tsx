'use client'

import {useRef} from 'react'
import {gsap, useGSAP} from '@/lib/gsap'
import SectionLabel from '@/components/ui/SectionLabel'

// O problema: o jeito atual (o gestor ao lado do vendedor) contra o app.
const pairs = [
  {
    bad: 'O gestor acompanha poucas visitas por semana',
    good: 'As conversas elegíveis chegam até você',
  },
  {
    bad: 'Feedback dias depois, de memória',
    good: 'Feedback com o trecho exato da conversa',
  },
  {
    bad: 'Cada gerente cobra de um jeito',
    good: 'O mesmo roteiro em todas as unidades',
  },
  {
    bad: 'Treino genérico, igual para todos',
    good: 'Coaching que parte do que o vendedor disse',
  },
]

export default function ComparisonSection() {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      // Desktop: pin + reveal sequencial (scrub)
      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const rows = gsap.utils.toArray<HTMLElement>('[data-row]', root.current!)
        gsap.set(rows, {opacity: 0.18, y: 14})

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: `+=${rows.length * 220}`,
            pin: true,
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        })

        rows.forEach((row) => {
          tl.to(row, {opacity: 1, y: 0, duration: 1, ease: 'power2.out'})
            .to(row.querySelector('[data-good]'), {'--lit': 1, duration: 0.6}, '<')
        })
        // O cleanup do useGSAP + mm.revert() já remove os triggers desta media query.
        // (Antes havia um ScrollTrigger.getAll().kill() global que derrubava as outras seções.)
      })

      // Mobile / reduced-motion: reveal simples sem pin
      mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-row]', {
          opacity: 0,
          y: 24,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power3.out',
          scrollTrigger: {trigger: root.current, start: 'top 75%'},
        })
      })

      return () => mm.revert()
    },
    {scope: root},
  )

  return (
    <section className="bg-parchment py-20 motion-safe:lg:py-0">
      {/* Pinado (lg + motion): caixa com a altura exata da viewport e padding simétrico
          igual à navbar (64px), para o conteúdo ficar centralizado na tela. */}
      <div
        ref={root}
        className="container flex flex-col justify-center motion-safe:lg:h-svh motion-safe:lg:min-h-0 motion-safe:lg:py-16"
      >
        <div className="mx-auto mb-8 max-w-3xl text-center lg:mb-[clamp(20px,4.8vh,40px)]">
          <SectionLabel>O problema</SectionLabel>
          <h2 className="mt-4 font-sans text-[length:clamp(32px,4.5vw,52px)] font-extrabold leading-[1.08] tracking-[-0.025em] text-parchment-text lg:text-[length:clamp(34px,min(4.5vw,6.2vh),52px)]">
            Acompanhe muito mais conversas sem ir junto na visita
          </h2>
        </div>

        {/* cabeçalho das colunas (desktop) */}
        <div className="mx-auto hidden w-full max-w-4xl grid-cols-2 gap-4 px-1 pb-3 lg:grid">
          <span className="text-sm font-semibold uppercase tracking-wide text-parchment-text/40">
            Hoje, com o gestor ao lado
          </span>
          <span className="text-sm font-semibold uppercase tracking-wide text-primary">
            Com o app da Perfecting
          </span>
        </div>

        <ul className="mx-auto flex w-full max-w-4xl flex-col gap-3">
          {pairs.map((p, i) => (
            <li key={i} data-row className="grid gap-3 sm:grid-cols-2">
              {/* ❌ */}
              <div className="flex items-center gap-3 rounded-card border border-black/8 bg-parchment-mid px-5 py-4">
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-red-500/10 text-red-500/80">
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M3 3l6 6M9 3l-6 6" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
                  </svg>
                </span>
                <span className="text-sm font-medium leading-snug text-parchment-text/55">{p.bad}</span>
              </div>
              {/* ✅ */}
              <div
                data-good
                className="flex items-center gap-3 rounded-card border border-primary/25 bg-white px-5 py-4 shadow-[0_0_0_1px_rgba(232,69,30,calc(var(--lit,0)*0.15)),0_10px_30px_-12px_rgba(232,69,30,calc(var(--lit,0)*0.4))]"
                style={{['--lit' as string]: 0}}
              >
                <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-primary/12 text-primary">
                  <svg width="13" height="13" viewBox="0 0 16 16" fill="none">
                    <path d="M3 8.5l3.2 3L13 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                </span>
                <span className="text-sm font-semibold leading-snug text-parchment-text">{p.good}</span>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
