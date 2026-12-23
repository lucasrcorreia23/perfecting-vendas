import {
  WORDMARK_BASELINE,
  WORDMARK_HEIGHT,
  WORDMARK_LETTERS,
  WORDMARK_WIDTH,
} from './wordmark-letters'

/** Largura sobre altura do logotipo: a altura renderizada é a largura dividida por isso. */
const WORDMARK_RATIO = WORDMARK_WIDTH / WORDMARK_HEIGHT

/**
 * Logotipo da Perfecting na largura inteira do rodapé, uma letra por SVG.
 *
 * Cada letra ocupa a fatia exata do arquivo da marca e gira em torno da linha de
 * base (a origem do transform fica nela). A perspectiva vem do container. O
 * logotipo é decorativo: o nome da marca já está no cabeçalho e no copyright.
 *
 * No desktop o wrapper é um container de tamanho que ocupa a altura livre do
 * rodapé: o logotipo fica com a largura inteira quando cabe e, em janela baixa,
 * encolhe pela altura (100cqh × proporção) para o rodapé caber numa tela.
 */
export default function FooterWordmark() {
  return (
    <div className="lg:flex lg:min-h-28 lg:flex-1 lg:items-end lg:[container-type:size]">
      <div
        aria-hidden
        data-footer-wordmark
        className="flex w-full items-start text-night-text lg:w-[min(100cqw,calc(100cqh*var(--wordmark-ratio)))]"
        style={{'--wordmark-ratio': WORDMARK_RATIO} as React.CSSProperties}
      >
        {WORDMARK_LETTERS.map((letter, i) => (
          // Invólucro da letra: recebe o efeito do cursor (--lift, ver FooterWordmarkHover)
          // e leva a perspectiva, para o giro de entrada da letra continuar em 3D. A letra
          // sob o cursor sobe e é preenchida com o degradê do botão principal.
          <span
            key={i}
            data-footer-key
            className="block shrink-0 transition-transform duration-300 ease-out [perspective:900px] [transform:translateY(calc(var(--lift,0)*-24px))]"
            style={{width: `${(letter.w / WORDMARK_WIDTH) * 100}%`}}
          >
            <svg
              data-footer-letter
              viewBox={`${letter.x} 0 ${letter.w} ${WORDMARK_HEIGHT}`}
              preserveAspectRatio="xMinYMin meet"
              className="block h-auto w-full overflow-visible"
              style={{transformOrigin: `50% ${WORDMARK_BASELINE * 100}%`}}
            >
              <defs>
                {/* O degradê do CTA (--gradient-brand), na diagonal de cada letra */}
                <linearGradient id={`footer-key-grad-${i}`} x1="0" y1="0" x2="1" y2="1">
                  <stop offset="0" stopColor="#e8432a" />
                  <stop offset="0.5" stopColor="#f2622a" />
                  <stop offset="1" stopColor="#ff8025" />
                </linearGradient>
              </defs>
              <path d={letter.d} fill="currentColor" />
              <path
                d={letter.d}
                fill={`url(#footer-key-grad-${i})`}
                className="transition-opacity duration-300 ease-out [opacity:min(1,calc(var(--lift,0)*1.6))]"
              />
            </svg>
          </span>
        ))}
      </div>
    </div>
  )
}
