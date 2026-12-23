'use client'

import {useEffect, useLayoutEffect, useRef} from 'react'

import {prefersReducedMotion, useInView} from '@/lib/use-in-view'

const useIsoLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect

/**
 * Número que conta de 0 até `value` quando entra na tela, com prefixo (+, -) e
 * sufixo (%, x, " pontos"). O HTML do servidor já sai com o valor final (sem JS,
 * leitor de tela e busca leem o número certo); no cliente ele volta a zero antes
 * da pintura e conta ao aparecer. Escreve direto no nó, sem re-renderizar.
 */
export default function CountUp({
  value,
  prefix = '',
  suffix = '',
  duration = 1100,
  className = '',
}: {
  value: number
  prefix?: string
  suffix?: string
  duration?: number
  className?: string
}) {
  const {ref, inView} = useInView<HTMLSpanElement>({threshold: 0.5})
  const ready = useRef(false)
  const text = (n: number) => `${prefix}${n}${suffix}`

  useIsoLayoutEffect(() => {
    const el = ref.current
    if (!el || prefersReducedMotion()) return
    el.textContent = text(0)
    ready.current = true
  }, [])

  useEffect(() => {
    const el = ref.current
    if (!el || !inView || !ready.current) return
    let frame = 0
    const start = performance.now()
    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / duration)
      el.textContent = text(Math.round(value * (1 - Math.pow(1 - t, 3))))
      if (t < 1) frame = requestAnimationFrame(tick)
    }
    frame = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(frame)
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [inView, value, duration])

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {text(value)}
    </span>
  )
}
