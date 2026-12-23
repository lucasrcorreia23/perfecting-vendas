'use client'

import {useCallback, useEffect, useRef, useState} from 'react'

import {MQ_REDUCED} from '@/lib/motion'

/**
 * Ciclo automático das cenas. Quem marca o tempo é a própria barra de progresso
 * (uma animação CSS): quando ela termina, `next` é chamado. Assim a barra e a
 * troca nunca se desencontram.
 *
 * Para quando o cursor está em cima, quando o quadro sai da tela e quando a
 * aba fica em segundo plano. Com redução de movimento não há ciclo: as abas
 * continuam clicáveis.
 */
export function useSceneCycle(count: number) {
  const [active, setActive] = useState(0)
  const [cycle, setCycle] = useState(0)
  const [hover, setHover] = useState(false)
  const [visible, setVisible] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [reduce, setReduce] = useState(false)
  const rootRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const mq = window.matchMedia(MQ_REDUCED)
    const syncReduce = () => setReduce(mq.matches)
    const syncHidden = () => setHidden(document.hidden)
    syncReduce()
    syncHidden()
    mq.addEventListener('change', syncReduce)
    document.addEventListener('visibilitychange', syncHidden)
    const root = rootRef.current
    const io = root
      ? new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {threshold: 0.2})
      : null
    if (root && io) io.observe(root)
    return () => {
      mq.removeEventListener('change', syncReduce)
      document.removeEventListener('visibilitychange', syncHidden)
      io?.disconnect()
    }
  }, [])

  const go = useCallback((index: number) => {
    setActive(index)
    setCycle((c) => c + 1)
  }, [])

  const next = useCallback(() => {
    setActive((i) => (i + 1) % count)
    setCycle((c) => c + 1)
  }, [count])

  return {
    active,
    go,
    next,
    /** muda a cada troca: use como `key` da barra para reiniciar a animação */
    cycle,
    auto: !reduce,
    paused: hover || !visible || hidden,
    rootRef,
    hoverProps: {
      onPointerEnter: () => setHover(true),
      onPointerLeave: () => setHover(false),
    },
  }
}

export const SCENE_MS = 9000
