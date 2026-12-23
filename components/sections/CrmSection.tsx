import SectionLabel from '@/components/ui/SectionLabel'
import Reveal from '@/components/anim/Reveal'
import SplitHeading from '@/components/anim/SplitHeading'

// Campos do lead preenchidos a partir da transcrição. Dados fictícios, os
// mesmos da visita mostrada na seção do gestor.
const fields = [
  {label: 'Lead', values: ['Kátia e Rui Serra']},
  {label: 'Status', values: ['Proposta apresentada'], accent: true},
  {label: 'Objeções', values: ['Preço acima do concorrente', 'Prazo de instalação']},
  {label: 'Decisores', values: ['Os dois presentes na visita']},
  {label: 'Próximo passo', values: ['Enviar a parcela ao lado do total']},
]

export default function CrmSection() {
  return (
    <section id="crm" className="scroll-mt-20 bg-parchment py-6 lg:py-10">
      <div className="container">
        <div className="grid items-center gap-10 rounded-3xl bg-parchment-dark px-6 py-12 sm:px-10 lg:grid-cols-2 lg:gap-16 lg:px-14 lg:py-16">
          <div>
            <Reveal>
              <SectionLabel>CRM</SectionLabel>
            </Reveal>
            <SplitHeading as="h2" className="mt-4 text-display-sm text-parchment-text">
              A conversa também alimenta o seu CRM
            </SplitHeading>
            <Reveal delay={0.15}>
              <p className="mt-4 max-w-xl text-base font-light leading-relaxed text-parchment-text/70 lg:text-lg">
                O que foi dito na visita vira dado do lead: status da negociação, objeções
                levantadas e as demais informações saem da transcrição. O vendedor não precisa
                digitar tudo depois do atendimento.
              </p>
            </Reveal>
          </div>

          {/* da transcrição para a ficha do lead */}
          <div aria-hidden className="mx-auto w-full max-w-md">
            <Reveal className="rounded-2xl border border-black/8 bg-white px-4 py-3 text-sm text-parchment-text/80">
              <span className="mr-2 text-xs tabular-nums text-parchment-text/40">18:42</span>
              “O de vocês ficou mais caro que o outro orçamento. E em quanto tempo instala?”
            </Reveal>

            <div className="flex justify-center py-2 text-primary">
              <svg width="18" height="26" viewBox="0 0 18 26" fill="none">
                <path d="M9 1v22M3 17l6 6 6-6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </div>

            <div className="overflow-hidden rounded-2xl border border-black/8 bg-white shadow-card">
              <div className="flex items-center justify-between border-b border-black/8 px-4 py-3">
                <span className="text-sm font-bold text-parchment-text">Ficha do lead</span>
                <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-[11px] font-semibold text-primary">
                  Preenchido pela conversa
                </span>
              </div>
              <Reveal stagger className="divide-y divide-black/6">
                {fields.map((f) => (
                  <div key={f.label} className="flex gap-4 px-4 py-3">
                    <div className="w-28 shrink-0 text-xs font-semibold uppercase tracking-wide text-parchment-text/45">
                      {f.label}
                    </div>
                    <div className="flex min-w-0 flex-1 flex-wrap gap-1.5">
                      {f.values.map((v) => (
                        <span
                          key={v}
                          className={`rounded-md px-2 py-0.5 text-sm font-medium ${
                            f.accent ? 'bg-primary/10 text-primary' : 'bg-parchment-dark text-parchment-text'
                          }`}
                        >
                          {v}
                        </span>
                      ))}
                    </div>
                  </div>
                ))}
              </Reveal>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
