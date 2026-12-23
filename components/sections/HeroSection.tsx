import Reveal from '@/components/anim/Reveal'
import FlutedGlass from '@/components/fx/FlutedGlass'
import CtaButton from '@/components/ui/CtaButton'
import HighlightTitle from '@/components/ui/HighlightTitle'
import PartnersStrip from '@/components/ui/PartnersStrip'
import PhotoMarquee from '@/components/ui/PhotoMarquee'

const TITLE_LINES = ['Coaching de vendas', 'presenciais *com IA*']

/**
 * Hero no formato da /coaching-de-campo do site: grafite do app com o vidro
 * canelado laranja, título centralizado em Anton com um trecho no bloco de
 * gradiente, um único CTA, a faixa de logos e, por último, a faixa de fotos
 * de borda a borda. `data-nav-surface="dark"` avisa o header.
 */
export default function HeroSection() {
  return (
    <section
      data-nav-surface="dark"
      className="relative isolate overflow-hidden bg-night pt-28 pb-12 text-night-text lg:pt-[clamp(6.5rem,15vh,9rem)] lg:pb-16"
    >
      <FlutedGlass palette="field" focus="edges" fluteWidth={24} strength={1} grain={0.05} className="-z-10" />

      <div className="relative">
        <div className="container flex flex-col items-center gap-7 text-center">
          <h1 className="text-display text-balance text-night-text">
            <HighlightTitle lines={TITLE_LINES} />
          </h1>

          <Reveal delay={0.15}>
            <p className="max-w-[61ch] text-lg font-normal leading-relaxed text-pretty text-night-text/85 lg:text-xl lg:font-light lg:text-night-muted">
              Seu gestor não pode estar em todas as visitas. Com o app da Perfecting, o vendedor
              grava o atendimento presencial pelo celular e o gestor orienta com o trecho exato da
              conversa.
            </p>
          </Reveal>

          <Reveal delay={0.25} className="flex w-full justify-center sm:w-auto">
            <CtaButton className="h-14! w-full px-9! text-base! sm:w-auto sm:min-w-[260px]" />
          </Reveal>
        </div>

        <PartnersStrip className="mt-12 lg:mt-[clamp(2rem,6vh,4rem)]" />

        <PhotoMarquee className="mt-10 lg:mt-14" />
      </div>
    </section>
  )
}
