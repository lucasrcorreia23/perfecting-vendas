import Image from 'next/image'
import SectionLabel from '@/components/ui/SectionLabel'
import Reveal from '@/components/anim/Reveal'
import SplitHeading from '@/components/anim/SplitHeading'

// Fotos e créditos em public/segmentos (ver CREDITOS.md).
const segments = [
  {
    image: '/segmentos/varejo-loja-tenis.jpg',
    imageAlt: 'Vendedor entregando a sacola para a cliente no balcão de uma loja de tênis',
    title: 'Varejo e lojas',
    body: 'Balcão e salão, com a abordagem e o fechamento conferidos pelo roteiro da loja.',
  },
  {
    image: '/segmentos/franquias-unidade.jpg',
    imageAlt: 'Atendentes uniformizadas servindo uma cliente no balcão da unidade',
    title: 'Franquias',
    body: 'O mesmo critério em todas as unidades, sem depender de quem é o gerente de cada loja.',
  },
  {
    image: '/segmentos/vendas-externas-visita.jpg',
    imageAlt: 'Consultora apresentando a proposta no tablet para um casal na visita',
    title: 'Vendas externas e visitas',
    body: 'Visitas de rua e de campo avaliadas sem o gestor precisar ir junto.',
  },
  {
    image: '/segmentos/reunioes-b2b-sala.jpg',
    imageAlt: 'Consultor cumprimentando os clientes no fechamento da reunião',
    title: 'Reuniões B2B presenciais',
    body: 'A reunião na sala do cliente com a mesma leitura de descoberta, objeções e próximo passo.',
  },
  {
    image: '/segmentos/concessionarias-showroom.jpg',
    imageAlt: 'Vendedor apresentando o carro para um casal no showroom',
    title: 'Concessionárias',
    body: 'Do primeiro contato no showroom à negociação, com feedback por etapa.',
  },
  {
    image: '/segmentos/imobiliarias-visita.jpg',
    imageAlt: 'Corretora mostrando o imóvel para uma família',
    title: 'Imobiliárias',
    body: 'Visitas a imóveis e propostas avaliadas com os critérios da sua operação.',
  },
]

export default function AudienceSection() {
  return (
    <section id="para-quem" className="scroll-mt-20 bg-parchment py-14 lg:py-20">
      <div className="container">
        <div className="mx-auto mb-8 max-w-3xl text-center lg:mb-12">
          <Reveal>
            <SectionLabel>Para quem</SectionLabel>
          </Reveal>
          <SplitHeading as="h2" className="mt-4 text-display-sm text-parchment-text">
            Para quem vende cara a cara
          </SplitHeading>
          <Reveal delay={0.2}>
            <p className="mt-4 text-base font-light leading-relaxed text-parchment-text/70 lg:text-lg">
              Onde o gestor não consegue estar em todos os atendimentos, o critério da empresa vai
              junto com o vendedor.
            </p>
          </Reveal>
        </div>

        <Reveal as="ul" stagger className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {segments.map((s) => (
            <li
              key={s.title}
              className="overflow-hidden rounded-3xl border border-black/8 bg-white"
            >
              <div className="relative aspect-[4/3]">
                <Image
                  src={s.image}
                  alt={s.imageAlt}
                  fill
                  sizes="(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <h3 className="text-base font-bold text-parchment-text">{s.title}</h3>
                <p className="mt-1.5 text-sm font-light leading-relaxed text-parchment-text/70">{s.body}</p>
              </div>
            </li>
          ))}
        </Reveal>
      </div>
    </section>
  )
}
