'use client'

import {useEffect, useRef, useState} from 'react'

import {FLUTED_PALETTES, type FlutedPaletteName} from '@/components/fx/palettes'
import {FLUTED_GLASS_FRAGMENT, FLUTED_GLASS_VERTEX} from '@/lib/fx/fluted-glass.frag'
import {createProgram, getUniforms, hexToRgb} from '@/lib/fx/gl'

const UNIFORMS = [
  'uResolution',
  'uTime',
  'uBg',
  'uColorA',
  'uColorB',
  'uColorC',
  'uFluteWidth',
  'uStrength',
  'uGrain',
  'uSpread',
  'uSides',
  'uMirror',
  'uWave',
  'uHorizon',
  'uDpr',
] as const

/** Intensidade da luz [esquerda, direita] para cada foco. */
const FOCUS_SIDES = {edges: [1, 1], left: [1, 0], right: [0, 1], full: [1, 1]} as const

export type FlutedGlassProps = {
  palette?: FlutedPaletteName
  /** largura de uma ranhura em pixels */
  fluteWidth?: number
  strength?: number
  grain?: number
  focus?: keyof typeof FOCUS_SIDES
  /** intensidade da luz em cada lateral, de 0 a 1; quando definida, substitui o focus */
  sides?: {left: number; right: number}
  /**
   * como a lateral direita espelha a esquerda: na diagonal a onda fica embaixo,
   * na horizontal fica na mesma altura
   */
  mirror?: 'diagonal' | 'horizontal'
  /**
   * Onda única de lado a lado, na fração da altura indicada (0 a 1), no lugar da
   * luz das laterais. É a variação usada fora do hero. Um valor negativo deixa a
   * linha acima da borda: aparecem só as ranhuras, com a luz escorrendo do topo.
   */
  horizon?: number
  /** amplitude das parciais da onda de luz; 0 deixa só o contorno liso */
  wave?: number
  /** deriva lenta dos focos de luz; ignorada com prefers-reduced-motion */
  animate?: boolean
  className?: string
}

const MAX_DPR = 1.5

/**
 * Vidro canelado com uma onda sonora de luz atrás: ranhuras retas que quebram a
 * linha luminosa em picos, como um espectro de som.
 *
 * O fallback em CSS é renderizado no servidor e fica visível desde o primeiro
 * frame. Quando o WebGL está disponível, o canvas entra por cima com um fade,
 * então não há piscada nem buraco se a GPU falhar. Estático por padrão: desenha
 * um frame e para.
 */
export default function FlutedGlass({
  palette = 'dark',
  fluteWidth = 24,
  strength = 1,
  grain = 0.06,
  focus = 'edges',
  sides,
  mirror = 'diagonal',
  horizon,
  wave = 1,
  animate = false,
  className = '',
}: FlutedGlassProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const [ready, setReady] = useState(false)
  const [near, setNear] = useState(false)
  const tone = FLUTED_PALETTES[palette]
  // Números soltos nas dependências: um objeto novo a cada render recriaria o programa.
  // No modo horizonte as laterais ficam apagadas, a não ser que venham explícitas.
  const left = sides?.left ?? (horizon ? 0 : FOCUS_SIDES[focus][0])
  const right = sides?.right ?? (horizon ? 0 : FOCUS_SIDES[focus][1])

  // Contexto WebGL e compilação do shader só perto da tela. No rodapé, criar tudo
  // na hidratação disputava a GPU com a primeira pintura da página no mobile.
  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry?.isIntersecting) return
        setNear(true)
        observer.disconnect()
      },
      {rootMargin: '300px 0px'},
    )
    observer.observe(canvas)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas || !near) return

    const gl = canvas.getContext('webgl2', {
      alpha: false,
      antialias: false,
      depth: false,
      stencil: false,
      powerPreference: 'low-power',
    })
    if (!gl) return

    const program = createProgram(gl, FLUTED_GLASS_VERTEX, FLUTED_GLASS_FRAGMENT)
    if (!program) return

    const uniforms = getUniforms(gl, program, UNIFORMS)
    const vao = gl.createVertexArray()
    gl.bindVertexArray(vao)
    gl.useProgram(program)

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const drifting = animate && !reduceMotion

    let dpr = 1
    let frame = 0
    let start = performance.now()
    let visible = true
    let disposed = false

    const draw = (time: number) => {
      if (disposed) return
      gl.uniform2f(uniforms.uResolution, canvas.width, canvas.height)
      gl.uniform1f(uniforms.uTime, drifting ? (time - start) / 1000 : 0)
      gl.uniform3fv(uniforms.uBg, hexToRgb(tone.bg))
      gl.uniform3fv(uniforms.uColorA, hexToRgb(tone.a))
      gl.uniform3fv(uniforms.uColorB, hexToRgb(tone.b))
      gl.uniform3fv(uniforms.uColorC, hexToRgb(tone.c))
      gl.uniform1f(uniforms.uFluteWidth, fluteWidth)
      gl.uniform1f(uniforms.uStrength, strength)
      gl.uniform1f(uniforms.uGrain, grain)
      gl.uniform1f(uniforms.uSpread, focus === 'full' ? 1 : 0)
      gl.uniform2f(uniforms.uSides, left, right)
      gl.uniform1f(uniforms.uMirror, mirror === 'horizontal' ? 1 : 0)
      gl.uniform1f(uniforms.uWave, wave)
      gl.uniform1f(uniforms.uHorizon, horizon ?? 0)
      gl.uniform1f(uniforms.uDpr, dpr)
      gl.drawArrays(gl.TRIANGLES, 0, 3)
      setReady(true)
    }

    // A deriva roda a 30 quadros por segundo: é fundo, não precisa de mais.
    let last = 0
    const loop = (time: number) => {
      if (disposed) return
      if (visible && time - last > 33) {
        last = time
        draw(time)
      }
      frame = requestAnimationFrame(loop)
    }

    const resize = () => {
      dpr = Math.min(window.devicePixelRatio || 1, MAX_DPR)
      const rect = canvas.getBoundingClientRect()
      const width = Math.max(1, Math.round(rect.width * dpr))
      const height = Math.max(1, Math.round(rect.height * dpr))
      if (canvas.width === width && canvas.height === height) return
      canvas.width = width
      canvas.height = height
      gl.viewport(0, 0, width, height)
      draw(performance.now())
    }

    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(canvas)
    resize()

    // Fora da tela ou com a aba escondida, a deriva para.
    const intersection = new IntersectionObserver(([entry]) => {
      visible = entry?.isIntersecting ?? true
    })
    intersection.observe(canvas)
    const onVisibility = () => {
      visible = !document.hidden
      if (visible && !drifting) draw(performance.now())
    }
    document.addEventListener('visibilitychange', onVisibility)

    const onContextLost = (e: Event) => {
      e.preventDefault()
      disposed = true
      cancelAnimationFrame(frame)
      setReady(false)
    }
    canvas.addEventListener('webglcontextlost', onContextLost)

    if (drifting) {
      start = performance.now()
      frame = requestAnimationFrame(loop)
    }

    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      intersection.disconnect()
      document.removeEventListener('visibilitychange', onVisibility)
      canvas.removeEventListener('webglcontextlost', onContextLost)
      gl.deleteProgram(program)
      gl.deleteVertexArray(vao)
    }
  }, [near, tone, fluteWidth, strength, grain, focus, left, right, mirror, wave, horizon, animate])

  const {crest, seam, glow} = tone.css
  // Focos dos cantos no fallback, na mesma posição e intensidade do shader.
  const cornerGlows = [
    {at: '0% 0%', weight: left},
    {at: mirror === 'horizontal' ? '100% 0%' : '100% 100%', weight: right},
  ].filter((corner) => corner.weight > 0)
  const centerMask =
    focus === 'full' && !sides
      ? 'none'
      : `linear-gradient(90deg, rgba(0,0,0,${left}) 0%, transparent 42%, transparent 58%, rgba(0,0,0,${right}) 100%)`

  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit] ${className}`}
    >
      {/* Fallback em CSS: sai no HTML do servidor e cobre quem não tem WebGL */}
      <div
        className="absolute inset-0"
        style={{
          background: tone.bg,
        }}
      />
      {cornerGlows.map((corner) => (
        <div
          key={corner.at}
          className="absolute inset-0"
          style={{
            background: `radial-gradient(ellipse 34% 46% at ${corner.at}, ${glow}, transparent 72%)`,
            opacity: corner.weight,
          }}
        />
      ))}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `repeating-linear-gradient(90deg, ${crest} 0px, ${crest} 1px, transparent 1px, transparent ${fluteWidth / 2}px, ${seam} ${fluteWidth / 2}px, ${seam} ${fluteWidth / 2 + 1}px, transparent ${fluteWidth / 2 + 1}px, transparent ${fluteWidth}px)`,
          maskImage: centerMask,
          WebkitMaskImage: centerMask,
        }}
      />
      {/* Fallback do modo horizonte: uma faixa de luz na altura da onda */}
      {horizon ? (
        <div
          className="absolute inset-x-0 h-[18%]"
          style={{top: `${horizon * 100}%`, background: `linear-gradient(to bottom, ${glow}, transparent)`}}
        />
      ) : null}
      {/* Canvas entra por cima quando o shader está pronto */}
      <canvas
        ref={canvasRef}
        className={`absolute inset-0 h-full w-full transition-opacity duration-500 ${
          ready ? 'opacity-100' : 'opacity-0'
        }`}
      />
      {palette !== 'light' && palette !== 'mist' && <div className="grain absolute inset-0" />}
    </div>
  )
}
