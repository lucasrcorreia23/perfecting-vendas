import Reveal from '@/components/anim/Reveal'
import SplitHeading from '@/components/anim/SplitHeading'

const items = [
  {
    title: 'Autorização antes de gravar',
    body: 'O app lembra o vendedor de pedir a autorização do cliente antes de começar.',
  },
  {
    title: 'O vendedor no controle',
    body: 'Ele inicia e encerra a gravação no próprio celular. Nada roda em segundo plano.',
  },
  {
    title: 'Feedback para o coaching',
    body: 'A gravação fica ligada à visita. O feedback vai ao vendedor e ao gestor.',
  },
]

export default function TrustSection() {
  return (
    <section id="confianca" className="scroll-mt-20 bg-parchment py-6 lg:py-10">
      <div className="container">
        <div className="grain relative overflow-hidden rounded-3xl bg-night px-7 py-12 lg:px-14 lg:py-16">
          <div className="relative z-10 mx-auto max-w-2xl text-center">
            <span className="inline-block text-[11px] font-semibold uppercase tracking-[0.2em] text-primary-glow">
              Confiança
            </span>
            <SplitHeading as="h2" className="mt-4 text-display-sm text-white">
              Gravar com transparência
            </SplitHeading>
            <Reveal delay={0.2}>
              <p className="mt-4 text-base font-light leading-relaxed text-white/70 lg:text-lg">
                O cliente sabe da gravação, e o vendedor decide quando gravar.
              </p>
            </Reveal>
          </div>

          <Reveal as="ul" stagger className="relative z-10 mt-10 grid gap-4 md:grid-cols-3">
            {items.map((item) => (
              <li
                key={item.title}
                className="rounded-2xl border border-white/10 bg-night-raised p-6"
              >
                <h3 className="text-base font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm font-light leading-relaxed text-white/65">{item.body}</p>
              </li>
            ))}
          </Reveal>
        </div>
      </div>
    </section>
  )
}
