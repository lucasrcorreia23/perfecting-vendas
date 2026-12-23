'use client'

import {useRef, useState} from 'react'

import Stage3D from '@/components/fx/three3d/Stage3D'
import DemoCta from '@/components/produto/DemoCta'
import GiantTitle from '@/components/ui/GiantTitle'
import {rillaPowers, type Power} from '@/content/home-rilla'

const GEM = {
  velocidade: 'gem-velocidade',
  visao: 'gem-visao',
  teletransporte: 'gem-teletransporte',
} as const

/** Cor do brilho atrás de cada joia (a cor da pedra) */
const GLOW = {velocidade: '255,122,26', visao: '255,178,31', teletransporte: '232,48,42'} as const

/**
 * Um poder: a frente tem a joia em 3D e o nome; o verso, o que o gestor passa a fazer.
 *
 * Como na Rilla: no hover o cartão acende, a joia cresce e sai da moldura e o
 * botão aparece; o clique vira o cartão. No celular (sem hover) o botão fica
 * sempre à vista e o toque vira o cartão. Pelo teclado, o botão da frente vira
 * e o "Voltar" do verso desvira; a face escondida fica `inert`. Um cartão
 * aberto por vez: virar um desvira o que estava aberto (o estado fica na seção).
 *
 * A frente não corta nada (a joia passa da borda): o recorte e a luz do cartão
 * ficam numa camada interna, nunca no elemento com preserve-3d.
 */
function PowerCard({power, flipped, setFlipped}: {power: Power; flipped: boolean; setFlipped: (open: boolean) => void}) {
  const glow = GLOW[power.id]

  return (
    <div className="flip-card relative h-[460px] sm:h-[500px]" data-flipped={flipped}>
      <div className="flip-inner">
        {/* Frente */}
        <div
          className="flip-face group/power cursor-pointer"
          data-3d-hover
          inert={flipped}
          onClick={(e) => {
            if ((e.target as HTMLElement).closest('button')) return
            setFlipped(true)
          }}
        >
          <div
            className="absolute inset-0 overflow-hidden rounded-[24px] border border-white/10 bg-[#141414] transition-[box-shadow,border-color] duration-500 group-hover/power:border-white/25"
            style={{
              backgroundImage: `radial-gradient(120% 70% at 50% 0%, rgba(${glow},0.32), transparent 62%), radial-gradient(80% 50% at 50% 100%, rgba(${glow},0.14), transparent 70%)`,
              boxShadow: `inset 0 0 0 1px rgba(${glow},0.18), inset 0 0 64px rgba(${glow},0.16)`,
            }}
          >
            {/* Luz que acende no hover */}
            <div
              aria-hidden
              className="absolute inset-0 opacity-0 transition-opacity duration-500 group-hover/power:opacity-100"
              style={{
                background: `radial-gradient(90% 60% at 50% 35%, rgba(${glow},0.38), transparent 70%)`,
              }}
            />
          </div>

          {/* A joia passa da borda de cima, como os heróis da Rilla */}
          {/* Área maior que o cartão: o anel e os brilhos não encostam na borda do canvas */}
          <Stage3D
            kind={GEM[power.id]}
            paused={flipped}
            className="absolute -inset-x-[30%] -top-[28%] bottom-[20%]"
          />

          <div className="absolute inset-x-0 bottom-0 flex flex-col items-center gap-4 p-6 text-center lg:p-8">
            <h3 className="text-[34px] leading-none font-bold tracking-[-0.03em] text-white drop-shadow-[0_2px_12px_rgba(0,0,0,0.6)] sm:text-[40px]">
              {power.name}
            </h3>
            <button
              type="button"
              onClick={() => setFlipped(true)}
              aria-label={`${power.button}: ver como funciona`}
              className="btn btn-primary btn-md transition-[opacity,transform] duration-300 [@media(hover:hover)]:translate-y-2 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover/power:translate-y-0 [@media(hover:hover)]:group-hover/power:opacity-100 [@media(hover:hover)]:focus-visible:translate-y-0 [@media(hover:hover)]:focus-visible:opacity-100"
            >
              {power.button}
            </button>
          </div>
        </div>

        {/* Verso */}
        <div
          className="flip-face flip-back flex cursor-pointer flex-col justify-between overflow-hidden rounded-[24px] bg-blaze-aa p-6 text-white lg:p-8"
          inert={!flipped}
          onClick={(e) => {
            if ((e.target as HTMLElement).closest('button')) return
            setFlipped(false)
          }}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="flex flex-col gap-2">
              <p className="text-[28px] leading-none font-bold tracking-[-0.02em]">{power.title}</p>
              <p className="text-[12px] font-semibold tracking-[0.04em] text-white/80 uppercase">
                {power.kicker}
              </p>
            </div>
            <button
              type="button"
              onClick={() => setFlipped(false)}
              aria-label="Voltar"
              className="flex size-9 shrink-0 cursor-pointer items-center justify-center rounded-full bg-white/15 transition-colors hover:bg-white/25 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white"
            >
              <svg viewBox="0 0 16 16" className="size-4" fill="none" aria-hidden>
                <path
                  d="M10 3 5 8l5 5"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </button>
          </div>
          <p className="text-[22px] leading-[1.15] font-bold tracking-[-0.02em] text-balance sm:text-[24px]">
            {power.body}
          </p>
          <DemoCta
            location="superpoderes"
            page="home"
            className="btn btn-md self-start bg-white text-[#b63d0b] hover:bg-white/90"
          />
        </div>
      </div>
    </div>
  )
}

/**
 * "Give your coaches SUPERPOWERS" da rilla.com, com joias no lugar dos
 * super-heróis: cada pedra é um poder (pedido do usuário, 25/11/2026). Seção
 * grafite, título gigante no laranja da marca (o amarelo da Rilla).
 */
export default function SuperpowerCards() {
  const {id, chip, title, items} = rillaPowers
  const railRef = useRef<HTMLDivElement>(null)
  const [active, setActive] = useState(0)
  // Só um cartão virado por vez
  const [openId, setOpenId] = useState<Power['id'] | null>(null)
  // Cartão mais perto do centro do carrossel (só no celular, onde ele rola)
  const onRailScroll = () => {
    const rail = railRef.current
    if (!rail) return
    const mid = rail.scrollLeft + rail.clientWidth / 2
    let best = 0
    ;[...rail.children].forEach((el, i) => {
      const c = (el as HTMLElement).offsetLeft + (el as HTMLElement).offsetWidth / 2
      const b = rail.children[best] as HTMLElement
      if (Math.abs(c - mid) < Math.abs(b.offsetLeft + b.offsetWidth / 2 - mid)) best = i
    })
    setActive(best)
  }
  return (
    <section
      id={id}
      data-nav-surface="dark"
      className="scroll-mt-(--header-h) overflow-x-clip bg-[#0b0b0b] pt-16 pb-24 text-white lg:pt-28 lg:pb-36"
    >
      <div className="container flex flex-col items-center gap-8 lg:gap-12">
        <span className="rilla-chip">{chip}</span>
        <GiantTitle lines={[title]} className="giant-blaze" maxRem={17} />

        {/* Celular: carrossel de arrastar, um cartão inteiro e a ponta do próximo (como
            na Rilla); o respiro em cima é a área das joias, que saem da moldura.
            Do lg para cima: os três lado a lado (no tablet os nomes não cabiam). */}
        <div
          ref={railRef}
          onScroll={onRailScroll}
          className="-mx-6 mt-0 flex w-[calc(100%+3rem)] snap-x snap-mandatory gap-4 overflow-x-auto px-[9%] pt-28 pb-2 [scrollbar-width:none] sm:-mx-7 sm:w-[calc(100%+3.5rem)] sm:px-[21%] md:-mx-8 md:w-[calc(100%+4rem)] lg:mx-0 lg:mt-36 lg:grid lg:w-full lg:snap-none lg:grid-cols-3 lg:gap-12 lg:overflow-visible lg:px-0 lg:pt-0 [&::-webkit-scrollbar]:hidden"
        >
          {items.map((power) => (
            <div key={power.id} className="w-full shrink-0 snap-center sm:w-[58%] lg:w-auto">
              <PowerCard
                power={power}
                flipped={openId === power.id}
                setFlipped={(open) => setOpenId(open ? power.id : null)}
              />
            </div>
          ))}
        </div>
        <div className="-mt-4 flex gap-2 lg:hidden" aria-hidden>
          {items.map((power, i) => (
            <span
              key={power.id}
              className={`h-1.5 rounded-full transition-all duration-300 ${i === active ? 'w-6 bg-[#f2622a]' : 'w-1.5 bg-white/30'}`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
