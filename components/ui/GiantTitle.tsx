import type {CSSProperties} from 'react'

/**
 * Título gigante de seção, como os da Rilla ("HOW IT WORKS", "SUPERPOWERS"):
 * Anton em caixa alta, cada linha esticada até a largura do container.
 *
 * É HTML estático do servidor, letra por letra. O movimento (cada letra começa
 * tombada para trás e fica em pé com a rolagem, da esquerda para a direita,
 * como na rilla.com) fica em GiantTitlesMotion, carregado com ssr: false e
 * desligado com movimento reduzido; aqui só ficam as marcas `data-giant-*`.
 *
 * `swap` (o "COACH / SELL MORE" da Rilla): a primeira palavra da linha troca
 * por outra com a rolagem, girando no lugar (ex.: ORIENTE MAIS → VENDA MAIS).
 */

/** Largura média de uma letra da Anton em caixa alta, em em (medida nos títulos do site) */
const CHAR_EM = 0.5

type GiantTitleProps = {
  lines: string[]
  /** primeira palavra que entra no lugar da primeira palavra da primeira linha */
  swap?: string
  /** teto do corpo, em rem (a linha curta não passa disso) */
  maxRem?: number
  className?: string
  style?: CSSProperties
  as?: 'h1' | 'h2'
  id?: string
}

function Chars({text, attr = 'data-giant-char'}: {text: string; attr?: string}) {
  return (
    <>
      {Array.from(text).map((ch, j) =>
        ch === ' ' ? (
          <span key={j} className="inline-block w-[0.22em]" />
        ) : (
          <span key={j} {...{[attr]: ''}} className="giant-char inline-block">
            {ch}
          </span>
        ),
      )}
    </>
  )
}

export default function GiantTitle({lines, swap, maxRem = 15, className = '', style, as: Tag = 'h2', id}: GiantTitleProps) {
  const [first, ...others] = lines
  const label = swap ? `${lines.join(' ')}. ${[swap, ...first.split(' ').slice(1)].join(' ')}.` : lines.join(' ')

  const size = (line: string) => {
    const chars = line.replaceAll(' ', '').length + (line.split(' ').length - 1) * 0.5
    // A linha ocupa a largura útil do container (até 80rem, menos o respiro dos lados)
    return `min(${maxRem}rem, calc((min(100vw, 80rem) - 3rem) / ${(chars * CHAR_EM).toFixed(2)}))`
  }

  return (
    <Tag
      id={id}
      aria-label={label}
      data-giant-title
      data-giant-swap={swap ? '' : undefined}
      className={`giant-title ${className}`}
      style={style}
    >
      {swap ? (
        (() => {
          const [word, ...rest] = first.split(' ')
          return (
            <span aria-hidden className="giant-title-line" style={{fontSize: size(first)}}>
              {/* A palavra que troca: a de saída no fluxo, a de entrada por cima, centralizada */}
              <span data-swap-slot className="relative inline-block whitespace-nowrap">
                <span data-swap-out className="inline-block">
                  <Chars text={word} />
                </span>
                <span data-swap-in className="absolute top-0 left-1/2 inline-block -translate-x-1/2 whitespace-nowrap">
                  <Chars text={swap} attr="data-giant-swap-char" />
                </span>
              </span>
              {rest.length > 0 && (
                <>
                  <span className="inline-block w-[0.22em]" />
                  <Chars text={rest.join(' ')} />
                </>
              )}
            </span>
          )
        })()
      ) : (
        <span aria-hidden className="giant-title-line" style={{fontSize: size(first)}}>
          <Chars text={first} />
        </span>
      )}
      {others.map((line, i) => (
        <span key={i} aria-hidden className="giant-title-line" style={{fontSize: size(line)}}>
          <Chars text={line} />
        </span>
      ))}
    </Tag>
  )
}
