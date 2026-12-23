import Image from 'next/image'

// Logos em 2× da altura exibida (h-5 = 20 px, h-8 = 32 px): o arquivo não passa pelo otimizador.
const PARTNERS = [
  {src: '/partners/marca-fiesc-reduzida_cor.webp', alt: 'FIESC', width: 141, height: 40, className: 'h-5 w-auto'},
  {src: '/partners/marca-senai-_reduzida_cor.webp', alt: 'SENAI', width: 151, height: 40, className: 'h-5 w-auto'},
  {src: '/partners/marca-sesi-reduzida_cor.webp', alt: 'SESI', width: 108, height: 40, className: 'h-5 w-auto'},
  {src: '/partners/marca-iel-reduzida_cor.webp', alt: 'IEL', width: 70, height: 40, className: 'h-5 w-auto'},
  {src: '/partners/marca-ciesc-reduzida_cor.webp', alt: 'CIESC', width: 138, height: 40, className: 'h-5 w-auto'},
  {src: '/partners/engenho.svg', alt: 'Engenho', width: 800, height: 115, className: 'h-5 w-auto'},
  // Marca empilhada (2,3:1): h-8 para o nome ter o mesmo peso óptico das demais.
  {src: '/partners/intimmi-care.webp', alt: 'Intimmi Care', width: 147, height: 64, className: 'h-8 w-auto'},
] as const

/**
 * Faixa comprida de logos correndo sem parar, em silhueta branca, para fundo
 * escuro. A trilha leva duas metades iguais e anda -50%; cada metade repete a
 * lista 2x para cobrir telas largas. Só a primeira lista é lida pelo leitor de tela.
 */
export default function PartnersStrip({
  label = 'Empresas que acreditam na Perfecting',
  className = '',
}: {
  label?: string | null
  className?: string
}) {
  return (
    <div className={`flex w-full flex-col items-center gap-5 ${className}`}>
      {label && (
        <p className="px-6 text-center text-[11px] font-semibold uppercase tracking-[0.2em] text-night-text/60">
          {label}
        </p>
      )}
      <div className="marquee w-full overflow-hidden [mask-image:linear-gradient(to_right,transparent,#000_8%,#000_92%,transparent)]">
        <div className="marquee-track flex w-max items-center" style={{['--marquee-dur' as string]: '48s'}}>
          {[0, 1].map((half) => (
            <div key={half} aria-hidden={half === 1 || undefined} className="flex shrink-0 items-center gap-16 pr-16">
              {[0, 1].flatMap((rep) =>
                PARTNERS.map((p) => {
                  const hidden = half === 1 || rep > 0
                  return (
                    <Image
                      key={`${half}-${rep}-${p.alt}`}
                      src={p.src}
                      alt={hidden ? '' : p.alt}
                      aria-hidden={hidden || undefined}
                      width={p.width}
                      height={p.height}
                      unoptimized
                      className={`${p.className} shrink-0 object-contain opacity-90 brightness-0 invert`}
                    />
                  )
                }),
              )}
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
