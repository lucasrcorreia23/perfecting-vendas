import {Fragment, type CSSProperties} from 'react'

/**
 * Título do rodapé dividido em letras, para acender em sequência no desktop.
 *
 * O nome acessível fica no heading inteiro (aria-label) e as letras são
 * decorativas. Cada palavra é um bloco que não quebra, então a divisão nunca
 * parte uma palavra no meio da linha. Sem animação, o texto já nasce aceso.
 *
 * No desktop cada linha (frase longa ou quebra explícita com \n) fica inteira, e
 * a fonte segue a largura da coluna (6cqw para uma linha de 35 letras, menos
 * quando a linha é mais longa), para nunca quebrar no meio.
 */
export default function FooterHeadline({text}: {text: string}) {
  // Quebra explícita com \n (ex.: a assinatura, "Venda melhor." sozinho embaixo).
  // Sem \n: frases curtas numa linha só; frases longas, uma por linha.
  const label = text.replace(/\n/g, ' ')
  const sentences = label.split(/(?<=\.)\s+/)
  const lines = text.includes('\n')
    ? text.split('\n')
    : sentences.every((s) => s.length <= 20)
      ? [label]
      : sentences
  // A fonte do desktop segue a linha mais longa: 6cqw cabia uma linha de 35 letras.
  const longest = Math.max(...lines.map((line) => line.length))
  const cqw = Math.min(6, (6 * 35) / longest).toFixed(2)
  return (
    <h2
      aria-label={label}
      data-footer-headline
      style={{'--footer-title-cqw': `${cqw}cqw`} as CSSProperties}
      className="footer-title mx-auto max-w-[16ch] lg:mx-0 text-[clamp(2.25rem,1.6rem+2.6vw,3.75rem)] leading-[1.02] font-semibold tracking-[-0.03em] text-balance text-night-text lg:max-w-none lg:text-[length:min(3.75rem,6svh,var(--footer-title-cqw))] lg:text-wrap"
    >
      <span aria-hidden>
        {lines.map((line, li) => {
          const words = line.split(' ')
          return (
            <Fragment key={li}>
              {words.map((word, wi) => (
                <span key={wi} className="inline-block whitespace-nowrap">
                  {[...word].map((char, ci) => (
                    <span key={ci} data-footer-char className="inline-block">
                      {char}
                    </span>
                  ))}
                  {(wi < words.length - 1 || li < lines.length - 1) && <span className="inline-block">&nbsp;</span>}
                </span>
              ))}
              {li < lines.length - 1 && <br className="hidden lg:block" />}
            </Fragment>
          )
        })}
      </span>
    </h2>
  )
}
