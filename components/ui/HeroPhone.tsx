'use client'

import {useEffect, useState} from 'react'
import PhoneFrame, {PhoneScreen} from '@/components/ui/PhoneFrame'

const screens = [
  {
    id: 'gravacao',
    label: 'Grava o atendimento',
    src: '/app/gravacao.png',
    alt: 'App da Perfecting gravando um atendimento presencial, com o cronômetro em 15:02 e a onda da voz',
  },
  {
    id: 'feedback',
    label: 'Recebe o feedback na hora',
    src: '/app/feedback.png',
    alt: 'Feedback de um atendimento no app, com resumo, tempo de fala e roteiro cumprido',
  },
  {
    id: 'transcricao',
    label: 'Abre o trecho da conversa',
    src: '/app/transcricao.png',
    alt: 'Transcrição do atendimento no app, com as falas do vendedor e do cliente separadas',
  },
]

const INTERVAL_MS = 3800

/** Celular do hero: passa pelas telas reais do app; as abas trocam a tela. */
export default function HeroPhone() {
  const [active, setActive] = useState(0)
  const [manual, setManual] = useState(false)

  useEffect(() => {
    if (manual) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => setActive((i) => (i + 1) % screens.length), INTERVAL_MS)
    return () => clearInterval(id)
  }, [manual])

  return (
    <div className="grain relative overflow-hidden rounded-3xl bg-night px-6 pb-0 pt-8 sm:px-10 sm:pt-10">
      {/* brilho do acento atrás do celular */}
      <div
        aria-hidden
        className="pointer-events-none absolute left-1/2 top-1/3 h-[420px] w-[420px] -translate-x-1/2 rounded-full opacity-60 blur-3xl"
        style={{background: 'radial-gradient(circle, rgba(255,128,37,0.45) 0%, transparent 70%)'}}
      />

      <div
        role="tablist"
        aria-label="Telas do app"
        className="relative z-10 mb-7 flex flex-wrap justify-center gap-2"
      >
        {screens.map((s, i) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={active === i}
            onClick={() => {
              setManual(true)
              setActive(i)
            }}
            className={`cursor-pointer rounded-full border px-3.5 py-1.5 text-xs font-semibold transition-colors ${
              active === i
                ? 'border-white bg-white text-night'
                : 'border-white/15 bg-white/5 text-white/70 hover:text-white'
            }`}
          >
            {s.label}
          </button>
        ))}
      </div>

      {/* o celular "sai" pela base do cartão */}
      <div className="relative z-10 mx-auto -mb-24 w-[240px] sm:-mb-28 sm:w-[270px]">
        <PhoneFrame>
          {screens.map((s, i) => (
            <PhoneScreen
              key={s.id}
              src={s.src}
              alt={s.alt}
              sizes="270px"
              priority={i === 0}
              className={`transition-opacity duration-700 ${active === i ? 'opacity-100' : 'opacity-0'}`}
            />
          ))}
        </PhoneFrame>
      </div>
    </div>
  )
}
