import Image from 'next/image'

// Logos em 2× da altura exibida (h-5 = 20 px, h-8 = 32 px): o arquivo não passa pelo otimizador.
const PARTNERS = [
  {
    src: '/partners/marca-fiesc-reduzida_cor.webp',
    alt: 'FIESC',
    width: 141,
    height: 40,
    className: 'h-5 w-auto grayscale',
  },
  {
    src: '/partners/marca-senai-_reduzida_cor.webp',
    alt: 'SENAI',
    width: 151,
    height: 40,
    className: 'h-5 w-auto grayscale',
  },
  // Demais entidades do Sistema FIESC (arquivos oficiais de fiesc.com.br/institucional/entidades, 25/11/2026)
  {src: '/partners/marca-sesi-reduzida_cor.webp', alt: 'SESI', width: 108, height: 40, className: 'h-5 w-auto grayscale'},
  {src: '/partners/marca-iel-reduzida_cor.webp', alt: 'IEL', width: 70, height: 40, className: 'h-5 w-auto grayscale'},
  {src: '/partners/marca-ciesc-reduzida_cor.webp', alt: 'CIESC', width: 138, height: 40, className: 'h-5 w-auto grayscale'},
  {src: '/partners/engenho.svg', alt: 'Engenho', width: 800, height: 115, className: 'h-5 w-auto'},
  // Marca empilhada (2,3:1): h-8 para o nome ter o mesmo peso óptico das demais.
  {
    src: '/partners/intimmi-care.webp',
    alt: 'Intimmi Care',
    width: 147,
    height: 64,
    className: 'h-8 w-auto grayscale',
  },
] as const

/** 'dark': rótulo e logos em branco, para o hero azul (logos viram silhueta branca). */
export default function PartnersBar({
  tone = 'light',
  align = 'start',
  delay,
  label = 'Empresas que acreditam',
  variant = 'row',
  rows = 1,
}: {
  tone?: 'light' | 'dark'
  /** 'start': à esquerda no desktop (hero lado a lado); 'center': sempre no centro (hero da home) */
  align?: 'start' | 'center'
  /** atraso da entrada (ex.: '1.2s'), quando o título tem a entrada mais longa */
  delay?: string
  label?: string | null
  /**
   * 'row': os logos parados, numa linha que quebra. 'marquee': correndo sem parar,
   * como a faixa de clientes da Rilla (com poucos logos, a trilha repete a lista
   * até cobrir a largura). `rows` (só no marquee): faixas em sentidos opostos.
   */
  variant?: 'row' | 'marquee'
  rows?: 1 | 2
}) {
  const dark = tone === 'dark'
  const start = align === 'start'
  const logo = (p: (typeof PARTNERS)[number], key: string, hidden = false) => (
    <Image
      key={key}
      src={p.src}
      alt={hidden ? '' : p.alt}
      aria-hidden={hidden || undefined}
      width={p.width}
      height={p.height}
      unoptimized
      className={`${p.className} shrink-0 object-contain transition-opacity duration-200 hover:opacity-100 ${
        dark ? 'brightness-0 invert opacity-90' : 'opacity-75'
      }`}
    />
  )

  return (
    <div
      style={delay ? {animationDelay: delay} : undefined}
      className={`animate-fade-up-delay-3 flex w-full flex-col items-center gap-3 ${start ? 'xl:items-start' : ''}`}
    >
      {label && (
        <p
          className={`font-sans text-sm mt-0 sm:mt-1 font-medium whitespace-nowrap ${
            dark ? 'text-white/90' : 'text-parchment-text/70'
          }`}
        >
          {label}
        </p>
      )}
      {variant === 'row' ? (
        <div className={`flex flex-wrap items-center justify-center gap-x-8 gap-y-4 ${start ? 'xl:justify-start' : ''}`}>
          {PARTNERS.map((p) => logo(p, p.alt))}
        </div>
      ) : (
        <div className="flex w-full flex-col gap-6">
          {Array.from({length: rows}, (_, row) => (
            <div
              key={row}
              className={`marquee w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)] ${row % 2 ? 'marquee-reverse' : ''}`}
            >
              {/* Duas metades iguais; cada metade repete a lista 2x para cobrir telas largas */}
              <div className="marquee-track flex w-max items-center" style={{['--marquee-dur' as string]: '48s'}}>
                {[0, 1].map((half) => (
                  <div key={half} aria-hidden={half === 1 || undefined} className="flex shrink-0 items-center gap-16 pr-16">
                    {[0, 1].flatMap((rep) => PARTNERS.map((p) => logo(p, `${half}-${rep}-${p.alt}`, half === 1 || rep > 0)))}
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
