'use client'

import {useRef} from 'react'
import {gsap, useGSAP} from '@/lib/gsap'
import SectionLabel from '@/components/ui/SectionLabel'

/**
 * Visão do gestor no computador: a tela de revisão da visita do painel web
 * (transcrição, Moment destacado, sugestão da IA, roteiro), reconstruída em
 * HTML para ficar nítida e animável. Dados fictícios, os mesmos do protótipo.
 *
 * O markup nasce no estado final (legível sem JS e sob reduced-motion); o GSAP
 * só recua para o estado inicial e toca o ciclo quando há movimento permitido.
 */

const SUGGESTION =
  'Ótima abertura, Daniela. Medir antes de falar de preço deu o tom da visita e te diferenciou da outra empresa, que só olhou a conta de luz.'

// Onda do player: alturas fixas (nada de Math.random, para o SSR bater com o cliente).
const WAVE = [
  5, 8, 6, 11, 4, 9, 13, 7, 10, 6, 12, 15, 9, 6, 11, 8, 4, 7, 13, 16, 10, 6, 9, 12, 5, 8, 14, 11, 7,
  5, 9, 13, 8, 6, 10, 15, 12, 7, 5, 9, 11, 6, 13, 16, 9, 7, 11, 8, 5, 10, 14, 9, 6, 12, 8, 5,
]
// Trechos da onda que são Moments (índices das barras).
const MOMENT_BARS = new Set([11, 12, 13, 19, 20, 21, 22, 35, 36, 43, 44, 45])
const FIRST_MOMENT_AT = (12 / WAVE.length) * 100

const roteiro = [
  {ok: true, title: 'Mediu o consumo antes de falar de preço', time: '06:31'},
  {ok: true, title: 'Levantou o prazo que o cliente tem em mente', time: '10:40'},
  {ok: true, title: 'Confirmou que todos os decisores estavam presentes', time: '02:48'},
  {ok: false, title: 'Abriu a proposta do concorrente linha a linha', time: null},
]

const points = [
  {
    title: 'Moments já marcados',
    body: 'A IA aponta os trechos da visita que merecem um comentário seu.',
  },
  {
    title: 'Sugestão pronta para editar',
    body: 'O feedback chega escrito. Você ajusta o texto e publica para o vendedor.',
  },
  {
    title: 'Roteiro conferido',
    body: 'Cada etapa do seu roteiro, com o minuto da conversa em que aconteceu.',
  },
]

function Check({ok}: {ok: boolean}) {
  return ok ? (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="mt-0.5 shrink-0 text-emerald-600" aria-hidden>
      <path d="M3 8.5l3.2 3L13 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  ) : (
    <svg width="14" height="14" viewBox="0 0 16 16" fill="none" className="mt-0.5 shrink-0 text-red-500" aria-hidden>
      <path d="M4 4l8 8M12 4l-8 8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
    </svg>
  )
}

export default function ManagerSection() {
  const root = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()

      mm.add('(prefers-reduced-motion: no-preference)', () => {
        const q = gsap.utils.selector(root)
        const typed = q('[data-typed]')[0] as HTMLElement | undefined
        const counter = {n: 0}

        // entrada da janela
        gsap.from(q('[data-window]'), {
          y: 60,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: {trigger: root.current, start: 'top 70%', once: true},
        })

        const tl = gsap.timeline({
          repeat: -1,
          repeatDelay: 2.4,
          defaults: {ease: 'power2.out'},
          scrollTrigger: {
            trigger: q('[data-window]')[0],
            start: 'top 80%',
            end: 'bottom top',
            toggleActions: 'play pause resume pause',
          },
        })

        tl.set(q('[data-playhead]'), {left: '0%'})
          .set(q('[data-moment]'), {opacity: 0.45, boxShadow: '0 0 0 0 rgba(255,128,37,0)'})
          .set(q('[data-underline]'), {backgroundSize: '0% 2px'})
          .set(q('[data-suggestion]'), {autoAlpha: 0, y: 14, scale: 0.97})
          .set(q('[data-publish]'), {scale: 1})
          .set(q('[data-roteiro-first]'), {opacity: 0.35})
          .call(() => {
            counter.n = 0
            if (typed) typed.textContent = ''
          })
          // o player chega no primeiro Moment
          .to(q('[data-playhead]'), {left: `${FIRST_MOMENT_AT}%`, duration: 1.3, ease: 'power1.inOut'}, 0.3)
          // o trecho acende
          .to(q('[data-moment]'), {
            opacity: 1,
            boxShadow: '0 18px 40px -18px rgba(255,128,37,0.55)',
            duration: 0.5,
          })
          .to(q('[data-underline]'), {backgroundSize: '100% 2px', duration: 1, ease: 'power1.inOut'}, '<0.1')
          .to(q('[data-roteiro-first]'), {opacity: 1, duration: 0.4}, '<')
          // a sugestão da IA aparece e é escrita
          .to(q('[data-suggestion]'), {autoAlpha: 1, y: 0, scale: 1, duration: 0.55, ease: 'back.out(1.6)'}, '-=0.2')
          .to(counter, {
            n: SUGGESTION.length,
            duration: 3,
            ease: 'none',
            onUpdate: () => {
              if (typed) typed.textContent = SUGGESTION.slice(0, Math.round(counter.n))
            },
          })
          // publicar
          .to(q('[data-publish]'), {scale: 1.07, duration: 0.22, yoyo: true, repeat: 1, ease: 'power1.inOut'}, '+=0.3')
      })

      return () => mm.revert()
    },
    {scope: root},
  )

  return (
    <section id="gestor" className="scroll-mt-20 bg-parchment py-6 lg:py-10">
      <div className="container">
        <div
          ref={root}
          className="grain relative overflow-hidden rounded-3xl bg-night px-5 pt-14 text-white sm:px-8 lg:px-14 lg:pt-20"
        >
          {/* luz laranja atrás da janela */}
          <div
            aria-hidden
            className="pointer-events-none absolute inset-x-0 bottom-0 h-[70%]"
            style={{
              background:
                'radial-gradient(60% 70% at 50% 100%, rgba(255,128,37,0.38) 0%, rgba(232,67,42,0.14) 45%, transparent 75%)',
            }}
          />

          <div className="relative z-10 mx-auto max-w-3xl text-center">
            <SectionLabel className="!text-primary-glow">Para o gestor</SectionLabel>
            <h2 className="mt-4 text-balance text-[30px] font-extrabold leading-[1.1] tracking-tight text-white lg:text-[46px]">
              No computador, a visita inteira na sua tela
            </h2>
            <p className="mx-auto mt-4 max-w-2xl text-base font-light leading-relaxed text-white/75 lg:text-lg">
              O acompanhamento não fica só no celular. No painel web, você abre a visita, vai direto
              aos momentos que importam e publica o feedback para o vendedor.
            </p>
          </div>

          <ul className="relative z-10 mx-auto mt-9 grid max-w-4xl gap-5 text-left sm:grid-cols-3">
            {points.map((p) => (
              <li key={p.title} className="border-l border-primary-glow/50 pl-4">
                <h3 className="text-sm font-bold text-white">{p.title}</h3>
                <p className="mt-1 text-sm font-light leading-relaxed text-white/65">{p.body}</p>
              </li>
            ))}
          </ul>

          {/* janela do painel web */}
          <div
            data-window
            aria-hidden
            className="relative z-10 mx-auto mt-10 max-w-5xl overflow-hidden rounded-t-2xl border border-b-0 border-white/15 bg-[#FFFAF6] text-slate-900 shadow-[0_-20px_80px_-20px_rgba(255,128,37,0.45)] lg:mt-14"
          >
            {/* barra da janela */}
            <div className="flex items-center gap-2 border-b border-black/8 bg-white px-4 py-2.5">
              <span className="h-2.5 w-2.5 rounded-full bg-black/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-black/15" />
              <span className="h-2.5 w-2.5 rounded-full bg-black/15" />
              <span className="ml-3 truncate text-xs font-medium text-slate-500">
                Perfecting · Visita de Daniela Ferreira
              </span>
            </div>

            <div className="grid lg:grid-cols-[1fr_250px]">
              <div className="min-w-0">
                {/* player */}
                <div className="flex items-center gap-3 border-b border-black/8 bg-white px-4 py-3">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-900 text-white">
                    <svg width="10" height="10" viewBox="0 0 10 10" fill="currentColor">
                      <path d="M2 1l7 4-7 4z" />
                    </svg>
                  </span>
                  <div className="hidden shrink-0 text-[10px] leading-tight text-slate-500 md:block">
                    <div>
                      <span className="text-slate-900">●</span> Daniela 58%
                    </div>
                    <div>
                      <span className="text-slate-300">●</span> Cliente 42%
                    </div>
                  </div>
                  <div className="relative flex h-8 min-w-0 flex-1 items-center gap-[2px]">
                    {WAVE.map((h, i) => (
                      <span
                        key={i}
                        className={`min-w-0 flex-1 rounded-[1px] ${
                          MOMENT_BARS.has(i) ? 'bg-[#FF8025]' : i % 3 === 0 ? 'bg-slate-300' : 'bg-slate-700'
                        }`}
                        style={{height: `${h * 2}px`}}
                      />
                    ))}
                    <span
                      data-playhead
                      className="absolute inset-y-0 w-px bg-slate-900"
                      style={{left: `${FIRST_MOMENT_AT}%`}}
                    />
                  </div>
                  <span className="hidden shrink-0 text-[11px] tabular-nums text-slate-500 sm:block">
                    6:31 / 32:18
                  </span>
                </div>

                {/* transcrição */}
                <div className="space-y-4 px-4 py-5 sm:px-5">
                  <div className="hidden sm:block">
                    <div className="text-xs font-semibold text-slate-700">Kátia e Rui Serra</div>
                    <div className="mt-1 flex gap-3 text-sm">
                      <span className="shrink-0 text-xs tabular-nums text-slate-400">06:12</span>
                      <span className="text-slate-700">
                        A conta sobe toda tarde e o andar de cima nunca fica abaixo de vinte e seis
                        graus.
                      </span>
                    </div>
                  </div>

                  <div className="grid items-start gap-4 md:grid-cols-[1.35fr_1fr]">
                    {/* Moment */}
                    <div
                      data-moment
                      className="overflow-hidden rounded-xl border border-[#FF8025]/35 border-l-[3px] border-l-[#FF8025] bg-white shadow-[0_18px_40px_-18px_rgba(255,128,37,0.55)]"
                    >
                      <div className="flex items-center justify-between gap-2 bg-[#FFF4EC] px-3 py-2 text-xs">
                        <span className="truncate">
                          <span className="font-bold text-[#C2410C]">✦ Moment 1 de 5</span>
                          <span className="text-slate-600"> · Mediu antes de falar de preço</span>
                        </span>
                        <span className="shrink-0 tabular-nums text-slate-500">06:31</span>
                      </div>
                      <div className="px-3 py-3">
                        <div className="text-xs font-semibold text-slate-700">
                          Daniela Ferreira{' '}
                          <span className="ml-1 font-medium text-emerald-600">● Acerto</span>
                        </div>
                        <p className="mt-1.5 text-sm leading-relaxed text-slate-900">
                          {/* sublinhado por background: acompanha a quebra de linha */}
                          <span
                            data-underline
                            className="bg-[linear-gradient(#FF8025,#FF8025)] bg-[position:0_100%] bg-no-repeat pb-0.5"
                            style={{backgroundSize: '100% 2px'}}
                          >
                            Antes de falar de preço, posso medir o consumo no quadro? Se a carga
                            estiver alta, um sistema maior não resolve o andar de cima.
                          </span>
                        </p>
                      </div>
                    </div>

                    {/* Sugestão da IA */}
                    <div data-suggestion className="moment-glow relative rounded-xl">
                      <div className="relative rounded-xl bg-white p-3">
                        <div className="flex items-center justify-between text-xs">
                          <span className="font-bold text-[#C2410C]">✦ Sugestão da IA</span>
                          <span className="text-slate-400">Escrever do zero</span>
                        </div>
                        <div className="relative mt-2 rounded-lg border border-black/8 p-2.5 text-[13px] leading-relaxed">
                          <span className="invisible">{SUGGESTION}</span>
                          <span data-typed className="absolute inset-2.5 text-slate-800">
                            {SUGGESTION}
                          </span>
                        </div>
                        <div className="mt-2.5 flex justify-end">
                          <span
                            data-publish
                            className="rounded-md px-3.5 py-1.5 text-xs font-semibold text-white"
                            style={{background: 'linear-gradient(90deg, #E8432A, #FF8025)'}}
                          >
                            Publicar
                          </span>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* roteiro */}
              <div className="hidden border-l border-black/8 bg-white p-4 lg:block">
                <div className="flex items-center justify-between">
                  <span className="text-sm font-bold text-slate-900">Roteiro</span>
                  <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-xs font-bold text-emerald-700">
                    82%
                  </span>
                </div>
                <ul className="mt-3 space-y-2">
                  {roteiro.map((r, i) => (
                    <li
                      key={r.title}
                      data-roteiro-first={i === 0 ? '' : undefined}
                      className="flex gap-2 rounded-lg border border-black/8 p-2.5"
                    >
                      <Check ok={r.ok} />
                      <span className="min-w-0 flex-1 text-xs font-semibold leading-snug text-slate-800">
                        {r.title}
                      </span>
                      {r.time && (
                        <span className="h-fit shrink-0 rounded border border-black/8 px-1 text-[10px] tabular-nums text-slate-500">
                          {r.time}
                        </span>
                      )}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
