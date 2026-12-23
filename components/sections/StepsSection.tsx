'use client'

import {useRef} from 'react'
import {gsap, useGSAP} from '@/lib/gsap'
import SectionLabel from '@/components/ui/SectionLabel'
import PhoneFrame, {PhoneScreen} from '@/components/ui/PhoneFrame'

const steps = [
  {
    n: '01',
    title: 'Grava',
    body: 'O app lembra o vendedor de pedir a autorização do cliente. Um toque começa a gravação.',
    src: '/app/consentimento.png',
    alt: 'Tela do app lembrando o vendedor de pedir a autorização do cliente antes de gravar',
  },
  {
    n: '02',
    title: 'Conversa',
    body: 'Seu vendedor atende cara a cara, como sempre, com o celular no bolso.',
    src: '/app/gravacao.png',
    alt: 'App da Perfecting gravando um atendimento presencial, com o cronômetro e a onda da voz',
  },
  {
    n: '03',
    title: 'Analisa',
    body: 'A IA transcreve a conversa elegível e confere o seu roteiro, item por item.',
    src: '/app/feedback.png',
    alt: 'Feedback de um atendimento no app, com resumo, tempo de fala e roteiro cumprido',
  },
  {
    n: '04',
    title: 'Revisa e orienta',
    body: 'O gestor revisa as evidências e dá o feedback com o trecho da conversa.',
    src: '/app/equipe.png',
    alt: 'Tela Equipe do app, com o roteiro cumprido na semana e por etapa',
  },
]

export default function StepsSection() {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(min-width: 1024px) and (prefers-reduced-motion: no-preference)', () => {
        const panels = gsap.utils.toArray<HTMLElement>('[data-panel]', root.current!)
        const dots = gsap.utils.toArray<HTMLElement>('[data-dot]', root.current!)
        gsap.set(panels, {autoAlpha: 0, y: 40})
        gsap.set(panels[0], {autoAlpha: 1, y: 0})
        gsap.set(dots[0], {color: '#E8451E'})

        const tl = gsap.timeline({
          scrollTrigger: {
            trigger: root.current,
            start: 'top top',
            end: `+=${panels.length * 90}%`,
            pin: '[data-pin]',
            scrub: 0.6,
            invalidateOnRefresh: true,
          },
        })

        panels.forEach((panel, i) => {
          if (i === 0) return
          tl.to(panels[i - 1], {autoAlpha: 0, y: -40, duration: 0.5, ease: 'power2.in'})
            .to(dots[i - 1], {color: 'rgba(30,28,36,0.25)', duration: 0.3}, '<')
            .to(panel, {autoAlpha: 1, y: 0, duration: 0.6, ease: 'power2.out'}, '<0.1')
            .to(dots[i], {color: '#E8451E', duration: 0.3}, '<')
        })
      })

      // mobile / reduced-motion: stack revelado
      mm.add('(max-width: 1023px) and (prefers-reduced-motion: no-preference)', () => {
        gsap.from('[data-panel]', {
          opacity: 0,
          y: 30,
          duration: 0.7,
          stagger: 0.15,
          ease: 'power3.out',
          scrollTrigger: {trigger: root.current, start: 'top 70%'},
        })
      })

      return () => mm.revert()
    },
    {scope: root},
  )

  return (
    <section id="etapas" data-pinned-section className="scroll-mt-24 bg-parchment motion-safe:lg:scroll-mt-0">
      <div ref={root}>
        {/* Pinado (lg + motion): caixa com a altura exata da viewport e padding simétrico
            igual à navbar (64px); o conteúdo encolhe com a altura (vh) para caber e ficar
            centralizado. Sem pin (mobile / reduced-motion) a altura é natural. */}
        <div
          data-pin
          className="relative flex flex-col justify-center overflow-hidden py-16 motion-safe:lg:h-svh motion-safe:lg:min-h-0"
        >
          <div className="container relative">
            <div className="mx-auto mb-6 max-w-3xl text-center lg:mb-[clamp(12px,calc(10vh_-_52px),32px)]">
              <SectionLabel>Como funciona</SectionLabel>
              <h2 className="mx-auto mt-3 max-w-2xl text-balance text-[26px] font-extrabold leading-[1.15] tracking-tight text-parchment-text lg:text-[length:clamp(26px,4.5vh,38px)]">
                Da conversa com o cliente à orientação do gestor. Em 4 etapas.
              </h2>
            </div>

            {/* progresso */}
            <div className="mx-auto mb-6 flex max-w-3xl items-center justify-center gap-3 lg:mb-[clamp(12px,calc(10vh_-_52px),32px)]">
              {steps.map((s, i) => (
                <div key={s.n} className="flex items-center gap-3">
                  <span
                    data-dot
                    className="text-lg font-bold"
                    style={{color: i === 0 ? '#E8451E' : 'rgba(30,28,36,0.25)'}}
                  >
                    {s.n}
                  </span>
                  {i < steps.length - 1 && <span className="h-px w-6 bg-black/10 lg:w-10" />}
                </div>
              ))}
            </div>

            {/* painéis: grid-stack só com motion (crossfade pinado). Sob reduced-motion
                ficam em fluxo vertical normal e legíveis. */}
            <div className="mx-auto max-w-3xl motion-safe:lg:grid">
              {steps.map((s) => (
                <article
                  key={s.n}
                  data-panel
                  className="mb-6 rounded-3xl border border-black/8 bg-white p-7 shadow-card lg:p-[clamp(18px,calc(8vh_-_35px),32px)] motion-safe:lg:mb-0 motion-safe:lg:[grid-area:1/1]"
                >
                  <div className="flex items-center gap-6 lg:gap-10">
                    <div className="flex flex-1 flex-col gap-4 lg:flex-row lg:items-start lg:gap-8">
                      <span className="text-5xl font-black text-gradient-stat lg:text-6xl">
                        {s.n}
                      </span>
                      <div className="flex flex-col gap-3">
                        <h3 className="text-xl font-bold text-parchment-text lg:text-2xl">{s.title}</h3>
                        <p className="text-base font-light leading-relaxed text-parchment-text/70">
                          {s.body}
                        </p>
                      </div>
                    </div>
                    <PhoneFrame className="hidden w-[130px] shrink-0 sm:block lg:w-[clamp(84px,15.5vh,130px)]">
                      <PhoneScreen src={s.src} alt={s.alt} sizes="130px" />
                    </PhoneFrame>
                  </div>
                </article>
              ))}
            </div>

          </div>
        </div>
      </div>
    </section>
  )
}
