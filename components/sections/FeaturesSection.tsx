import SectionLabel from '@/components/ui/SectionLabel'
import Reveal from '@/components/anim/Reveal'
import SplitHeading from '@/components/anim/SplitHeading'
import CtaButton from '@/components/ui/CtaButton'

const features = [
  {
    category: 'Feedback',
    title: 'Veja o roteiro cumprido, item por item',
    body: 'O feedback traz o resumo da conversa, o tempo de fala do vendedor e do cliente e cada item do roteiro da sua empresa. Você sabe onde a venda travou sem ouvir a gravação inteira.',
    // prancheta com check
    icon: <path d="M5.5 2.5h5M4 3.5h8v10H4zM6 8.5l1.5 1.5L10 7" />,
  },
  {
    category: 'Transcrição',
    title: 'Abra a conversa no trecho exato',
    body: 'A transcrição separa as falas do vendedor e do cliente, e o player toca a partir do ponto escolhido. O feedback deixa de ser de memória.',
    // ondas de som
    icon: <path d="M2 6.5v3M5 4v8M8 2v12M11 4.5v7M14 6.5v3" />,
  },
  {
    category: 'Histórico',
    title: 'Acompanhe os atendimentos de cada vendedor',
    body: 'O gestor vê o histórico do time, filtra por vendedor e abre qualquer atendimento. Dá para acompanhar sem ir junto na visita.',
    // relógio
    icon: <path d="M8 2a6 6 0 100 12A6 6 0 008 2zM8 5v3.2l2 1.3" />,
  },
  {
    category: 'Equipe',
    title: 'Compare o time por etapa do roteiro',
    body: 'A tela Equipe mostra o roteiro cumprido na semana e em qual etapa o time mais perde. O coaching parte do que as conversas mostram.',
    // barras
    icon: <path d="M3 13V8M8 13V3M13 13V6" />,
  },
]

export default function FeaturesSection() {
  return (
    <section id="recursos" className="scroll-mt-20 bg-parchment py-14 lg:py-20">
      <div className="container">
        <div className="mx-auto mb-8 max-w-3xl text-center lg:mb-12">
          <Reveal>
            <SectionLabel>Recursos</SectionLabel>
          </Reveal>
          <SplitHeading as="h2" className="mt-4 text-display-sm text-parchment-text">
            O que o app mostra de cada atendimento analisado
          </SplitHeading>
        </div>

        <Reveal as="ul" stagger className="grid gap-5 sm:grid-cols-2">
          {features.map((f) => (
            <li
              key={f.category}
              className="flex flex-col gap-4 rounded-3xl border border-black/8 bg-white p-7 transition-colors duration-300 hover:border-primary/30 lg:p-8"
            >
              <div className="flex items-center gap-3">
                <span className="flex h-10 w-10 items-center justify-center rounded-full bg-primary/10 text-primary">
                  <svg width="18" height="18" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
                    {f.icon}
                  </svg>
                </span>
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                  {f.category}
                </span>
              </div>
              <div>
                <h3 className="text-lg font-bold leading-snug text-parchment-text lg:text-xl">{f.title}</h3>
                <p className="mt-2 text-sm font-light leading-relaxed text-parchment-text/70 lg:text-base">
                  {f.body}
                </p>
              </div>
            </li>
          ))}
        </Reveal>

        <div className="mt-10 flex justify-center">
          <CtaButton />
        </div>
      </div>
    </section>
  )
}
