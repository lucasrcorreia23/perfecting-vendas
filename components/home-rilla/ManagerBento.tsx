'use client'

import Image from 'next/image'
import {useEffect, useRef, useState} from 'react'

import DemoCta from '@/components/produto/DemoCta'
import {SCENE_MS, useSceneCycle} from '@/components/scenes/useSceneCycle'
import GiantTitle from '@/components/ui/GiantTitle'
import {rillaManager} from '@/content/home-rilla'
import {MQ_REDUCED} from '@/lib/motion'

/** Título dos cartões de foto, em cima à esquerda, em branco */
function Headline({lines, className = ''}: {lines: string[]; className?: string}) {
  return (
    <h3
      className={`text-[26px] leading-[1.05] font-bold tracking-[-0.02em] text-white md:text-[32px] ${className}`}
    >
      {lines.map((line) => (
        <span key={line} className="block">
          {line}
        </span>
      ))}
    </h3>
  )
}

/**
 * Texto da sugestão sendo escrito quando o cartão entra na tela. O texto
 * inteiro fica no HTML (invisível) para guardar a altura e para quem lê sem
 * movimento; por cima, a parte já "digitada".
 */
function TypedText({text}: {text: string}) {
  const ref = useRef<HTMLParagraphElement>(null)
  const [count, setCount] = useState<number | null>(null)

  useEffect(() => {
    const el = ref.current
    if (!el || window.matchMedia(MQ_REDUCED).matches) return
    let timer = 0
    const io = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        io.disconnect()
        let n = 0
        setCount(0)
        timer = window.setInterval(() => {
          n += 2
          setCount(n)
          if (n >= text.length) window.clearInterval(timer)
        }, 28)
      },
      {threshold: 0.6},
    )
    io.observe(el)
    return () => {
      io.disconnect()
      window.clearInterval(timer)
    }
  }, [text])

  const typing = count !== null && count < text.length
  return (
    <p ref={ref} className="relative text-[15px] leading-snug font-medium text-white">
      <span className={count === null ? '' : 'invisible'}>{text}</span>
      {count !== null && (
        <span aria-hidden className="absolute inset-0">
          {text.slice(0, count)}
          {typing && <span className="ml-0.5 inline-block h-[1em] w-[2px] translate-y-[2px] bg-white" />}
        </span>
      )}
    </p>
  )
}

/** Cartão grande: a foto do gestor e, embaixo, o moment com a sugestão da IA */
function ScreenCard({className = ''}: {className?: string}) {
  const {screen} = rillaManager
  return (
    <article
      className={`group relative isolate flex flex-col justify-between gap-10 overflow-hidden rounded-[16px] bg-night p-4 md:rounded-[24px] md:p-5 ${className}`}
    >
      <Image
        src={screen.photo}
        alt={screen.photoAlt}
        fill
        sizes="(max-width: 768px) 100vw, 640px"
        quality={80}
        className="-z-10 object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.03] motion-reduce:transition-none"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.6),rgba(0,0,0,0.15)_38%,rgba(0,0,0,0.35)_55%,rgba(0,0,0,0.7))]"
      />
      <Headline lines={screen.headline} />

      {/* O moment e a sugestão da IA, no vidro dos cartões */}
      <div className="flex flex-col gap-4 rounded-[12px] bg-black/45 p-4 text-white backdrop-blur-xl backdrop-saturate-150 md:rounded-[16px] md:p-5">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-2 text-[13px]">
          <span className="rounded-[6px] bg-white/15 px-2 py-1 font-semibold">✦ {screen.moment}</span>
          <span className="font-semibold">{screen.momentTitle}</span>
        </div>
        <p className="text-[15px] leading-snug text-white/85">
          <span className="mr-2 text-[13px] text-white/60 tabular-nums">{screen.time}</span>
          <span className="font-semibold text-white">{screen.speaker}:</span> “{screen.line}”
        </p>
        <div className="mt-1 flex flex-col gap-3 rounded-[12px] bg-white/10 p-4">
          <span className="text-[12px] font-bold tracking-[0.04em] text-white/70 uppercase">
            ✦ {screen.suggestionLabel}
          </span>
          <TypedText text={screen.suggestion} />
          <span aria-hidden className="self-end rounded-[8px] bg-white/15 px-3 py-2 text-[13px] font-semibold text-white">
            {screen.publish}
          </span>
        </div>
      </div>
    </article>
  )
}

/** Bloco laranja: uma palavra grande no lugar do número */
function Tile({word, label, className = ''}: {word: string; label: string; className?: string}) {
  return (
    <div
      className={`flex flex-col justify-between gap-8 rounded-[16px] bg-blaze-aa p-5 text-white md:rounded-[24px] md:p-6 ${className}`}
    >
      <p className="text-[26px] leading-none font-bold tracking-[-0.04em] sm:text-[44px] lg:text-[40px] xl:text-[52px]">
        {word}
      </p>
      <p className="text-[18px] leading-[1.1] font-bold tracking-[-0.02em] text-balance sm:text-[22px] md:text-[26px]">
        {label}
      </p>
    </div>
  )
}

/** Cartão largo: cada aba é um campo do CRM; a ativa mostra a fala de onde ele saiu */
function CrmCard() {
  const {crm} = rillaManager
  const {active, go, next, cycle, auto, paused, rootRef, hoverProps} = useSceneCycle(crm.fields.length)

  return (
    <div
      ref={rootRef}
      {...hoverProps}
      className="relative isolate grid gap-6 overflow-hidden rounded-[16px] bg-night p-4 md:rounded-[24px] md:p-5 lg:min-h-[560px] lg:grid-cols-[minmax(0,1fr)_minmax(0,420px)]"
    >
      <Image
        src={crm.photo}
        alt={crm.photoAlt}
        fill
        sizes="(max-width: 1024px) 100vw, 1216px"
        quality={80}
        className="-z-10 object-cover"
      />
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.65),rgba(0,0,0,0.35)_45%,rgba(0,0,0,0.75))] lg:bg-[linear-gradient(to_right,rgba(0,0,0,0.6),rgba(0,0,0,0.15)_45%,rgba(0,0,0,0.6))]"
      />

      <div className="flex flex-col justify-between gap-8">
        <div className="flex flex-col gap-3">
          <Headline lines={crm.headline} />
          <p className="max-w-[30ch] text-[17px] leading-snug font-semibold text-white/85">{crm.body}</p>
        </div>

        {/* A ficha do lead: o campo ativo acende */}
        <div className="w-full max-w-[420px] overflow-hidden rounded-[12px] bg-black/45 text-white backdrop-blur-xl backdrop-saturate-150 md:rounded-[16px]">
          <div className="flex flex-wrap items-center justify-between gap-2 px-4 pt-4 pb-2">
            <span className="text-[15px] font-bold">
              {crm.cardTitle} · {crm.lead}
            </span>
            <span className="rounded-[6px] bg-white/15 px-2 py-1 text-[11px] font-semibold text-white/85">
              {crm.cardTag}
            </span>
          </div>
          <dl className="flex flex-col gap-1 p-2">
            {crm.fields.map((f, i) => (
              <div
                key={f.id}
                className={`flex gap-4 rounded-[8px] px-2 py-2.5 transition-colors duration-500 ${i === active ? 'bg-white/15' : ''}`}
              >
                <dt className="w-[104px] shrink-0 pt-0.5 text-[11px] font-bold tracking-[0.04em] text-white/60 uppercase">
                  {f.tab}
                </dt>
                <dd className="flex flex-col gap-0.5 text-[14px] leading-snug font-semibold">
                  {f.values.map((v) => (
                    <span key={v}>{v}</span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </div>
      </div>

      {/* Abas: os campos; a ativa abre a fala da conversa. Linha de tempo à direita. */}
      <div className="flex gap-3 lg:mt-auto">
        <div
          role="tablist"
          aria-label="Campos do CRM preenchidos pela conversa"
          aria-orientation="vertical"
          className="flex min-w-0 flex-1 flex-col gap-2"
        >
          {crm.fields.map((f, i) => {
            const isActive = i === active
            return (
              <button
                key={f.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => go(i)}
                className={`flex cursor-pointer flex-col gap-2 rounded-[12px] px-4 py-3 text-left text-white backdrop-blur-xl transition-colors duration-300 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white ${
                  isActive ? 'bg-white/20' : 'bg-white/10 hover:bg-white/15'
                }`}
              >
                <span className="text-[15px] font-semibold">{f.tab}</span>
                {isActive && (
                  <span className="flex flex-col gap-1">
                    <span className="text-[13px] text-white/75 tabular-nums">Na conversa, aos {f.time}</span>
                    <span className="text-[15px] leading-snug font-medium">“{f.line}”</span>
                  </span>
                )}
              </button>
            )
          })}
          {/* O único CTA da página, também aqui */}
          <DemoCta location="crm" page="home" className="btn btn-primary btn-md mt-1 w-full" />
        </div>
        <span
          aria-hidden
          className="relative hidden w-[2px] shrink-0 overflow-hidden rounded-full bg-white/25 lg:block"
        >
          {auto && (
            <span
              key={cycle}
              className="scene-progress-y absolute inset-0 bg-white"
              style={{
                animationDuration: `${SCENE_MS}ms`,
                animationPlayState: paused ? 'paused' : 'running',
              }}
              onAnimationEnd={next}
            />
          )}
        </span>
      </div>
    </div>
  )
}

/**
 * "Oriente mais / Venda mais": o título gigante que alterna as duas palavras e,
 * no lugar dos depoimentos, o que converte: a tela do gestor no computador
 * (moment e sugestão da IA) e a conversa alimentando o CRM. Mesmo mosaico:
 * cartão de foto, dois blocos laranja desencontrados e o cartão largo com abas.
 */
export default function ManagerBento() {
  const {id, titleLines, titleSwap, tiles} = rillaManager
  return (
    <section id={id} className="scroll-mt-(--header-h) bg-parchment py-16 lg:py-24">
      <div className="container flex flex-col gap-10 lg:gap-16">
        <GiantTitle lines={titleLines} swap={titleSwap} className="text-parchment-text" maxRem={15} />

        <div className="flex flex-col gap-3 md:gap-4">
          <div className="grid gap-3 md:gap-4 lg:grid-cols-2">
            <ScreenCard className="lg:min-h-[600px]" />
            <div className="grid grid-cols-2 gap-3 md:gap-4">
              <Tile {...tiles[0]} className="min-h-[260px] lg:min-h-0" />
              <Tile {...tiles[1]} className="min-h-[260px] lg:mt-[38%] lg:min-h-0" />
            </div>
          </div>
          <CrmCard />
        </div>
      </div>
    </section>
  )
}
