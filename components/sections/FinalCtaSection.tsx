import Reveal from '@/components/anim/Reveal'
import SplitHeading from '@/components/anim/SplitHeading'
import Image from 'next/image'
import CtaButton from '@/components/ui/CtaButton'

/**
 * Foto de atendimento numa lateral do cartão: tingida pelo laranja do fundo
 * (luminosity) e sumindo em direção ao texto. Decorativa, só em telas largas.
 */
function SidePhoto({side, src}: {side: 'left' | 'right'; src: string}) {
  const left = side === 'left'
  const mask = `linear-gradient(to ${left ? 'right' : 'left'}, #000 0%, rgba(0,0,0,0.55) 45%, transparent 100%)`
  return (
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-y-0 hidden w-[32%] opacity-50 mix-blend-luminosity lg:block ${
        left ? 'left-0' : 'right-0'
      }`}
      style={{maskImage: mask, WebkitMaskImage: mask}}
    >
      <Image src={src} alt="" fill sizes="420px" className="object-cover" />
    </div>
  )
}

export default function FinalCtaSection() {
  return (
    <section className="bg-parchment py-10 pb-16 lg:py-16 lg:pb-24">
      <div className="container">
        <div
          className="grain relative flex flex-col items-center gap-6 overflow-hidden rounded-3xl px-8 py-12 text-center lg:py-16"
          style={{
            background:
              'linear-gradient(135deg, var(--color-primary-hover) 0%, var(--color-primary) 55%, var(--color-primary-glow) 130%)',
          }}
        >
          <SidePhoto side="left" src="/images/campo/lateral/segmento-financeiro.jpg" />
          <SidePhoto side="right" src="/images/campo/lateral/segmento-saas-b2b.jpg" />
          <SplitHeading
            as="h2"
            className="relative z-10 max-w-2xl text-[34px] font-bold leading-tight tracking-tight text-white lg:text-[52px]"
          >
            Oriente seu time de qualquer lugar
          </SplitHeading>
          <Reveal delay={0.2}>
            <p className="relative z-10 mx-auto max-w-lg text-lg font-light leading-relaxed text-white/90">
              Seus vendedores gravam as conversas pelo celular. Você acompanha as visitas a
              distância e orienta pelo trecho que importa.
            </p>
          </Reveal>
          <Reveal delay={0.3} className="relative z-10 mt-2">
            <CtaButton variant="light" className="min-w-[230px]" />
          </Reveal>
        </div>
      </div>
    </section>
  )
}
