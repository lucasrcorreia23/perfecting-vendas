'use client'

import {useEffect, useRef} from 'react'

/**
 * Título de seção da home. Quando entra na tela, cada linha sobe de trás de um
 * recorte (uma depois da outra) e uma faixa de luz atravessa o texto uma vez. O
 * texto tem um degradê discreto: um pouco mais claro só no canto de cima, como
 * luz batendo.
 *
 * Substitui as letras em pé do H1 (StandLine) nos títulos de seção: aquele
 * efeito anima cada letra em 3D e, ao rolar a página, travava. Aqui anima um
 * elemento por linha, só com `transform` e uma passada de luz (ver `.rise-*` em
 * globals.css).
 *
 * Sem JavaScript ou com movimento reduzido o título já nasce visível; o estado
 * de espera (`data-rise="wait"`) só é aplicado no cliente, e só quando o título
 * ainda está abaixo da tela.
 */
export default function StandTitle({
  lines,
  tone = 'light',
  className = '',
}: {
  /** uma frase por linha no desktop; no celular cada linha quebra entre palavras */
  lines: string[]
  tone?: 'light' | 'dark'
  className?: string
}) {
  const ref = useRef<HTMLHeadingElement>(null)

  useEffect(() => {
    const el = ref.current
    if (!el) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (el.getBoundingClientRect().top < window.innerHeight * 0.92) return
    el.dataset.rise = 'wait'
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return
        delete el.dataset.rise
        observer.disconnect()
      },
      {threshold: 0.5},
    )
    observer.observe(el)
    return () => observer.disconnect()
  }, [])

  return (
    <h2 ref={ref} className={`text-display-sm text-display-home-lg ${tone === 'dark' ? 'rise-dark' : 'rise-light'} ${className}`}>
      {lines.map((line, i) => (
        <span key={line} className="rise-line">
          <span className="rise-text" style={{transitionDelay: `${i * 0.12}s`, animationDelay: `${0.35 + i * 0.12}s`}}>
            {line}
          </span>
        </span>
      ))}
    </h2>
  )
}
