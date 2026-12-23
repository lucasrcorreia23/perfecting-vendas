'use client'

import Image from 'next/image'
import {useEffect, useRef, type PointerEvent, type ReactNode} from 'react'

import StandTitle from '@/components/ui/StandTitle'
import {homeAudience} from '@/content/home'

/** Deriva contínua, em px por segundo. */
const DRIFT = 44

/**
 * Quem vende cara a cara, numa faixa que corre sem parar, de borda a borda e sem
 * esvanecer nas pontas. A trilha leva os cartões duas vezes e a posição dá a
 * volta a cada metade, então a emenda não aparece; a segunda cópia é
 * `aria-hidden`.
 *
 * Com o mouse em cima a faixa para e aparecem duas setas discretas, que passam
 * um cartão por vez. Dá para arrastar (mouse ou dedo): a faixa segue a mão e
 * continua com a inércia do gesto. A posição vive fora do React (refs +
 * requestAnimationFrame); o laço só roda com a faixa na tela e, com movimento
 * reduzido, ela fica parada e anda só com seta ou arrasto.
 *
 * O nome do segmento fica numa barra de vidro sobre a foto. No hover a barra
 * cresce e o texto sai de dentro dela; onde não há mouse (celular), o texto já
 * aparece aberto.
 */
type Segment = {id: string; title: string; image: string; imageAlt: string; body?: string}

export default function AudienceCarousel({
  id = homeAudience.id,
  segments = homeAudience.segments,
  heading,
  showBody = true,
  className = 'bg-parchment-mid',
}: {
  id?: string
  segments?: Segment[]
  /** título da seção; sem ele, o da home antiga (StandTitle + subtítulo) */
  heading?: ReactNode
  /** texto que sai do nome no hover; a versão Rilla mostra só o nome */
  showBody?: boolean
  className?: string
} = {}) {
  const track = useRef<HTMLUListElement>(null)
  const pos = useRef(0)
  const target = useRef(0)
  const frame = useRef(0)
  const last = useRef(0)
  const hovering = useRef(false)
  const drifting = useRef(true)
  const drag = useRef<{x: number; start: number; lastX: number; lastT: number; v: number; moved: boolean} | null>(null)

  /** Largura de um período (uma cópia dos cartões) e de um cartão com o respiro. */
  const measure = () => {
    const el = track.current
    const card = el?.firstElementChild as HTMLElement | null
    if (!el || !card) return {period: 1, step: 1}
    return {period: el.scrollWidth / 2, step: card.offsetWidth + parseFloat(getComputedStyle(card).marginRight)}
  }

  const render = () => {
    const el = track.current
    if (!el) return
    const {period} = measure()
    const x = ((pos.current % period) + period) % period
    el.style.transform = `translate3d(${(-x).toFixed(1)}px, 0, 0)`
  }

  const loop = (now: number) => {
    const dt = Math.min(64, now - (last.current || now)) / 1000
    last.current = now
    if (!drag.current && !hovering.current && drifting.current) target.current += DRIFT * dt
    pos.current += (target.current - pos.current) * (drag.current ? 0.4 : 0.1)
    render()
    frame.current = requestAnimationFrame(loop)
  }
  const start = () => {
    if (frame.current) return
    last.current = 0
    frame.current = requestAnimationFrame(loop)
  }
  const stop = () => {
    cancelAnimationFrame(frame.current)
    frame.current = 0
  }

  useEffect(() => {
    const el = track.current
    if (!el) return
    drifting.current = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const observer = new IntersectionObserver(([entry]) => (entry.isIntersecting ? start() : stop()))
    observer.observe(el)
    return () => {
      observer.disconnect()
      stop()
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  /** Passa um cartão, alinhando no começo do próximo (ou do anterior). */
  const go = (dir: 1 | -1) => {
    const {step} = measure()
    target.current = (dir === 1 ? Math.floor(target.current / step + 1.001) : Math.ceil(target.current / step - 1.001)) * step
    start()
  }

  const onDown = (e: PointerEvent<HTMLDivElement>) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return
    if ((e.target as HTMLElement).closest('button')) return
    drag.current = {x: e.clientX, start: target.current, lastX: e.clientX, lastT: performance.now(), v: 0, moved: false}
  }
  const onMove = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (!d) return
    if (!d.moved && Math.abs(e.clientX - d.x) > 4) {
      d.moved = true
      e.currentTarget.setPointerCapture(e.pointerId)
      e.currentTarget.dataset.dragging = 'true'
    }
    if (!d.moved) return
    target.current = d.start - (e.clientX - d.x)
    const now = performance.now()
    d.v = 0.7 * d.v + 0.3 * ((e.clientX - d.lastX) / Math.max(1, now - d.lastT)) // px por ms, suavizado
    d.lastX = e.clientX
    d.lastT = now
  }
  const onUp = (e: PointerEvent<HTMLDivElement>) => {
    const d = drag.current
    if (!d) return
    // Inércia: o gesto rápido leva a faixa adiante; depois ela volta a correr sozinha
    if (d.moved) target.current += Math.max(-900, Math.min(900, -d.v * 280))
    drag.current = null
    delete e.currentTarget.dataset.dragging
  }

  return (
    <section id={id} className={`scroll-mt-(--header-h) py-12 lg:py-24 ${className}`}>
      <div className="container">
        {heading ?? (
          <div className="flex flex-col items-center gap-6 text-center">
            <StandTitle lines={homeAudience.titleLines} />
            <p className="max-w-[40ch] text-lg leading-relaxed font-light text-balance text-parchment-text/70 lg:max-w-none lg:text-xl lg:whitespace-nowrap">
              {homeAudience.subtitle}
            </p>
          </div>
        )}
      </div>

      <div
        role="group"
        aria-roledescription="carrossel"
        aria-label="Segmentos que vendem cara a cara"
        onPointerEnter={(e) => {
          if (e.pointerType === 'mouse') hovering.current = true
        }}
        onPointerLeave={() => {
          hovering.current = false
        }}
        onPointerDown={onDown}
        onPointerMove={onMove}
        onPointerUp={onUp}
        onPointerCancel={onUp}
        className="group/strip relative mt-12 w-full cursor-grab touch-pan-y overflow-hidden select-none data-[dragging=true]:cursor-grabbing"
      >
        {/* Respiro como margem de cada item (não `gap`): assim metade da trilha é um período exato */}
        <ul ref={track} className="flex w-max will-change-transform">
          {[...segments, ...segments].map((segment, i) => {
            const first = i < segments.length
            return (
              <li
                key={i}
                aria-hidden={!first}
                className="group relative isolate mr-4 aspect-[4/3] w-[300px] shrink-0 overflow-hidden rounded-2xl bg-parchment-darker sm:w-[360px] md:rounded-3xl lg:mr-6 lg:w-[416px]"
              >
                <Image
                  src={segment.image}
                  alt={first ? segment.imageAlt : ''}
                  fill
                  sizes="(max-width: 640px) 300px, (max-width: 1024px) 360px, 416px"
                  quality={72}
                  draggable={false}
                  // Nascem fora da tela na horizontal: com lazy entrariam brancas no meio da volta
                  loading="eager"
                  fetchPriority="low"
                  className="pointer-events-none object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04] motion-reduce:transition-none"
                />
                <div className="absolute inset-x-2 bottom-2 rounded-[12px] bg-black/35 px-4 py-3 text-white backdrop-blur-xl backdrop-saturate-150 md:inset-x-3 md:bottom-3 md:rounded-[16px] md:px-5 md:py-4">
                  <h3 className={`text-[17px] leading-snug font-semibold tracking-[-0.01em] md:text-lg ${showBody ? '' : 'text-center'}`}>{segment.title}</h3>
                  {showBody && segment.body && (
                  <div className="grid grid-rows-[1fr] transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] motion-reduce:transition-none [@media(hover:hover)]:grid-rows-[0fr] [@media(hover:hover)]:group-hover:grid-rows-[1fr]">
                    <p className="overflow-hidden text-sm leading-relaxed text-white/90 transition-opacity duration-500 [@media(hover:hover)]:opacity-0 [@media(hover:hover)]:group-hover:opacity-100">
                      <span className="block pt-1">{segment.body}</span>
                    </p>
                  </div>
                  )}
                </div>
              </li>
            )
          })}
        </ul>

        {/* Setas discretas: aparecem com o mouse em cima da faixa (ou com foco pelo teclado) */}
        {(
          [
            [-1, 'Segmento anterior', 'M10 3 5 8l5 5', 'left-4 lg:left-8'],
            [1, 'Próximo segmento', 'm6 3 5 5-5 5', 'right-4 lg:right-8'],
          ] as const
        ).map(([dir, label, path, side]) => (
          <button
            key={label}
            type="button"
            aria-label={label}
            onClick={() => go(dir)}
            className={`absolute top-1/2 ${side} hidden size-12 -translate-y-1/2 cursor-pointer items-center justify-center rounded-full bg-black/35 text-white opacity-0 backdrop-blur-xl transition-opacity duration-300 group-hover/strip:opacity-100 hover:bg-black/50 focus-visible:opacity-100 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-white [@media(hover:hover)]:flex`}
          >
            <svg viewBox="0 0 16 16" className="size-4" fill="none" aria-hidden>
              <path d={path} stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        ))}
      </div>
    </section>
  )
}
