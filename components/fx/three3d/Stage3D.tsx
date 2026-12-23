'use client'

import {useEffect, useRef, useState} from 'react'

import type {StageHandle} from './engine'
import type {SceneKind} from './scenes'

/**
 * Palco 3D de um cartão (joia ou objeto). A imagem estática vem no HTML do
 * servidor e fica por baixo; o canvas aparece por cima quando o primeiro quadro
 * fica pronto (como o vidro canelado). O motor (three.js, ~150 kB) só é
 * baixado quando o cartão chega perto da tela e nunca com movimento reduzido;
 * sem WebGL, fica a imagem.
 *
 * O hover e o cursor vêm do ancestral mais próximo com `data-3d-hover` (o
 * cartão inteiro), e `paused` para o desenho (cartão virado). `lit` acende a
 * joia por fora, como o hover (a joia "carrega" quando a cena pede; usado nos
 * Superpoderes do /coaching-de-campo). O `kind` de um palco nunca troca: quem
 * precisa de várias joias empilha um Stage3D por joia.
 */
export default function Stage3D({
  kind,
  className = '',
  paused = false,
  lit = false,
}: {
  kind: SceneKind
  className?: string
  paused?: boolean
  lit?: boolean
}) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const handle = useRef<StageHandle | null>(null)
  const [ready, setReady] = useState(false)
  // A imagem estática só aparece depois de carregar (sem ícone de imagem quebrada)
  const [posterLoaded, setPosterLoaded] = useState(false)
  const posterRef = useRef<HTMLImageElement>(null)
  // O motor chega depois (import lazy): o estado atual vai nele assim que o palco nasce
  const pausedRef = useRef(paused)
  const litRef = useRef(lit)

  useEffect(() => {
    // Carregou antes da hidratação: o onLoad do React não chegou a ver
    const img = posterRef.current
    if (img?.complete && img.naturalWidth > 0) setPosterLoaded(true)
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    let alive = true
    let visibleNow = false
    const host = (canvas.closest('[data-3d-hover]') as HTMLElement | null) ?? canvas

    // Carrega o motor quando o cartão chega perto da tela; depois só liga e desliga o desenho
    const near = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting || handle.current) return
        near.disconnect()
        import('./engine').then(({registerStage}) => {
          if (!alive) return
          handle.current = registerStage(canvas, kind, {
            onReady: () => alive && setReady(true),
            onFail: () => alive && setReady(false),
          })
          handle.current?.setVisible(visibleNow)
          handle.current?.setPaused(pausedRef.current)
          if (litRef.current) handle.current?.setHovered(true)
        })
      },
      {rootMargin: '400px'},
    )
    near.observe(canvas)

    const seen = new IntersectionObserver(([entry]) => {
      visibleNow = entry.isIntersecting
      handle.current?.setVisible(visibleNow)
    })
    seen.observe(canvas)

    const onEnter = (e: PointerEvent) => {
      if (e.pointerType === 'mouse') handle.current?.setHovered(true)
    }
    const onLeave = () => handle.current?.setHovered(false)
    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      const rect = host.getBoundingClientRect()
      handle.current?.setPointer(((e.clientX - rect.left) / rect.width) * 2 - 1, -(((e.clientY - rect.top) / rect.height) * 2 - 1))
    }
    host.addEventListener('pointerenter', onEnter)
    host.addEventListener('pointerleave', onLeave)
    host.addEventListener('pointermove', onMove)

    const resize = new ResizeObserver(() => handle.current?.resize())
    resize.observe(canvas)

    return () => {
      alive = false
      near.disconnect()
      seen.disconnect()
      resize.disconnect()
      host.removeEventListener('pointerenter', onEnter)
      host.removeEventListener('pointerleave', onLeave)
      host.removeEventListener('pointermove', onMove)
      handle.current?.dispose()
      handle.current = null
    }
  }, [kind])

  useEffect(() => {
    pausedRef.current = paused
    handle.current?.setPaused(paused)
  }, [paused])

  useEffect(() => {
    litRef.current = lit
    handle.current?.setHovered(lit)
  }, [lit])

  return (
    <div aria-hidden className={`pointer-events-none ${className}`}>
      {/* Imagem estática (gerada em /lab/3d): primeira pintura, movimento reduzido e sem WebGL */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        ref={posterRef}
        src={`/images/home-rilla/3d/${kind}.webp`}
        alt=""
        decoding="async"
        onLoad={() => setPosterLoaded(true)}
        className={`absolute inset-0 h-full w-full object-contain transition-opacity duration-500 ${posterLoaded && !ready ? 'opacity-100' : 'opacity-0'}`}
      />
      <canvas
        ref={canvasRef}
        className={`absolute inset-0 h-full w-full transition-opacity duration-500 ${ready ? 'opacity-100' : 'opacity-0'}`}
      />
    </div>
  )
}
