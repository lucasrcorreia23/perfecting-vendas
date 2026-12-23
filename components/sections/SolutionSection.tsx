import SectionLabel from '@/components/ui/SectionLabel'
import Reveal from '@/components/anim/Reveal'
import SplitHeading from '@/components/anim/SplitHeading'
import PhoneFrame, {PhoneScreen} from '@/components/ui/PhoneFrame'

const cards = [
  {
    id: 'gestor',
    role: 'Para o gestor',
    title: 'O gestor acompanha o time à distância',
    body: 'O roteiro cumprido na semana, por vendedor e por etapa. Você abre o atendimento e ouve o trecho, não a visita inteira.',
    src: '/app/equipe.png',
    alt: 'Tela Equipe do app, com o roteiro cumprido na semana e por etapa do playbook',
  },
  {
    id: 'vendedor',
    role: 'Para o vendedor',
    title: 'O vendedor recebe o feedback no celular, na hora',
    body: 'Logo depois do atendimento, o app mostra o que ele cumpriu do roteiro e onde a venda travou. O gestor completa com a orientação dele.',
    src: '/app/feedback.png',
    alt: 'Feedback de um atendimento no app, com resumo, tempo de fala e roteiro cumprido',
  },
]

export default function SolutionSection() {
  return (
    <section id="app" className="scroll-mt-20 rounded-3xl bg-parchment-dark py-14 lg:py-20">
      <div className="container">
        <div className="mx-auto mb-8 max-w-2xl text-center lg:mb-12">
          <Reveal>
            <SectionLabel>O app</SectionLabel>
          </Reveal>
          <SplitHeading as="h2" className="mt-4 text-display-sm text-parchment-text">
            O mesmo app para o vendedor e para o gestor
          </SplitHeading>
        </div>

        <Reveal as="ul" stagger className="grid gap-5 lg:grid-cols-2">
          {cards.map((c) => (
            <li
              key={c.id}
              className="flex flex-col overflow-hidden rounded-3xl border border-black/8 bg-white sm:flex-row"
            >
              <div className="flex flex-1 flex-col justify-center gap-3 p-7 lg:p-9">
                <span className="text-xs font-semibold uppercase tracking-[0.16em] text-primary">
                  {c.role}
                </span>
                <h3 className="text-xl font-bold leading-snug text-parchment-text lg:text-2xl">
                  {c.title}
                </h3>
                <p className="text-sm font-light leading-relaxed text-parchment-text/70 lg:text-base">
                  {c.body}
                </p>
              </div>
              {/* o celular aparece cortado pela base do cartão */}
              <div className="flex h-[300px] shrink-0 justify-center overflow-hidden bg-night px-8 pt-8 sm:h-auto sm:max-h-[360px] sm:w-[250px]">
                <PhoneFrame className="w-[190px] shrink-0 self-start">
                  <PhoneScreen src={c.src} alt={c.alt} sizes="190px" />
                </PhoneFrame>
              </div>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
