/**
 * Copy da versão B da home, na estrutura e no texto de legacy.rilla.com,
 * traduzidos ao pé da letra (pedido do usuário em 25/11/2026). Vive em
 * /lab/home-2, com noindex herdado de app/lab/layout.tsx.
 *
 * ATENÇÃO: números e falas são os da Rilla, traduzidos, e servem de EXEMPLO
 * (`placeholder: true`). Trocar por dados reais e aprovados antes de qualquer
 * publicação; o build de produção falha enquanto houver exemplo.
 */

const EXAMPLE = {name: 'Nome Sobrenome'}

export const legacyMeta = {
  title: 'Perfecting | O fim do acompanhamento de campo',
  description: 'Oriente seu time com visitas de campo virtuais para aumentar as vendas.',
}

export const legacyHero = {
  title: 'O fim do acompanhamento de campo',
  /** o trecho entre * leva o sublinhado, como na Rilla */
  subtitle: 'Oriente seu time com visitas de campo virtuais para *aumentar as vendas*',
  cta: 'Agende uma demonstração',
  stories: {label: 'Todas as histórias de clientes', href: '/demo'},
  photo: '/images/home-legacy/hero-aperto-de-mao.jpg',
  photoAlt: 'Vendedor apertando a mão do cliente depois de fechar o negócio',
}

export const legacyHowItWorks = {
  id: 'como-funciona',
  title: 'Como funciona',
  steps: [
    {n: '1', label: 'Converse', body: 'Seus vendedores conversam com os clientes cara a cara.', visual: 'wave'},
    {n: '2', label: 'Grave', body: 'Eles gravam as conversas com o app da Perfecting.', visual: 'recording'},
    {n: '3', label: 'Analise', body: 'Nossa IA transcreve, analisa e ajuda você a dar um feedback melhor.', visual: 'adherence'},
  ] satisfies {n: string; label: string; body: string; visual: 'wave' | 'recording' | 'adherence'}[],
}

export const legacyResults = {
  id: 'resultados',
  stories: {label: 'Todas as histórias de clientes', href: '/demo'},
  title: 'Resultados de times de vendas de ponta',
  items: [
    {
      id: 'automotivo',
      stat: '100x mais coaching. Ticket médio +7% em um mês.',
      quote: 'Fez diferença na hora e aumentou nosso faturamento',
      person: `${EXAMPLE.name}, CEO`,
      company: 'Empresa de exemplo',
      segment: 'Serviços automotivos',
      photo: '/images/home-legacy/resultado-oficina.jpg',
      photoAlt: 'Consultor da oficina conversando com o cliente',
      placeholder: true,
    },
    {
      id: 'servicos',
      stat: '13% de aumento no ticket médio',
      quote: 'O que a Perfecting faz com sobra é ajudar você a maximizar a conversão e o ticket',
      person: `${EXAMPLE.name}, CEO`,
      company: 'Empresa de exemplo',
      segment: 'Serviços residenciais',
      photo: '/images/home-legacy/resultado-servicos.jpg',
      photoAlt: 'Técnico conversando com a moradora na casa dela',
      placeholder: true,
    },
    {
      id: 'construcao',
      stat: '45% de aumento nas vendas',
      quote: 'Tivemos ótima adesão. Nosso time de vendas viu as vantagens logo no começo',
      person: `${EXAMPLE.name}, VP sênior de vendas`,
      company: 'Empresa de exemplo',
      segment: 'Construção de casas',
      photo: '/images/home-legacy/resultado-construtora.jpg',
      photoAlt: 'Corretora conversando com o cliente em frente ao empreendimento',
      placeholder: true,
    },
  ],
}

export type LegacyFeature = {
  id: string
  title: string
  body: string
  link: {label: string; href: string}
  quote: string
  /** trecho da citação que leva o sublinhado (como "coached 100x more sales calls" na Rilla) */
  quoteHighlight?: string
  person: string
  visual: 'visibility' | 'adherence' | 'insights'
  placeholder?: boolean
}

export const legacyFeatures: LegacyFeature[] = [
  {
    id: 'visibilidade',
    title: 'Tenha 100% de visibilidade de cada conversa de venda',
    body: 'As visitas de campo virtuais trazem gravações, transcrições, resumos e análises de cada visita de venda. Revise, comente, crie destaques e muito mais.',
    link: {label: 'Veja como', href: '/demo'},
    quote: 'O que a Perfecting faz com sobra é ajudar você a maximizar a conversão e o ticket',
    person: `${EXAMPLE.name}, CEO, Empresa de exemplo`,
    visual: 'visibility',
    placeholder: true,
  },
  {
    id: 'tempo',
    title: 'Economize tempo e oriente 8x mais rápido',
    body: 'Gestores de vendas que orientam com a IA da Perfecting são 8x mais rápidos e 20x mais eficientes. Dê feedback para todos os vendedores todos os dias. E deixe seus gestores orientarem o dobro de vendedores.',
    link: {label: 'Veja como', href: '/demo'},
    quote: 'Começamos com a Perfecting no início deste ano e nossas vendas subiram 45%',
    person: `${EXAMPLE.name}, VP sênior de vendas e marketing da Empresa de exemplo`,
    visual: 'adherence',
    placeholder: true,
  },
  {
    id: 'dados',
    title: 'Tenha insights de dados com inteligência de IA',
    body: 'Inteligência de vendas em escala: 1000x mais dados, 1000x mais rápido, 1000x mais eficiente. Analise milhares de conversas de uma vez e descubra insights poderosos.',
    link: {label: 'Veja como', href: '/demo'},
    quote:
      'Orientei 100x mais conversas de venda nas primeiras semanas com a Perfecting do que nos últimos 5 anos. Isso vai somar milhões ao valor da nossa empresa',
    quoteHighlight: 'Orientei 100x mais conversas de venda',
    person: `${EXAMPLE.name}, CEO, Empresa de exemplo`,
    visual: 'insights',
    placeholder: true,
  },
]

export const legacyStats = {
  id: 'numeros',
  titleBefore: 'Venda mais com a',
  titleBrand: 'Perfecting',
  items: [
    {value: 40, suffix: '%', label: 'Aumento médio na taxa de fechamento.'},
    {value: 8, suffix: 'X', label: 'Economia média de tempo para gestores de vendas.'},
    {value: 17, suffix: '%', label: 'Aumento médio no ticket médio.'},
  ],
  placeholder: true,
}

export const legacyFaqPrompt = {
  title: 'Dúvidas sobre privacidade, adesão, IA?',
  cta: {label: 'Ler o FAQ', href: '/#faq'},
}

export const legacyClosing = {
  lines: ['Economize tempo.', 'Oriente melhor.', 'Venda mais.'],
  cta: 'Agende uma demonstração',
  /** mural de rostos, em preto e branco (public/images/home-legacy/mural) */
  wall: Array.from({length: 12}, (_, i) => `/images/home-legacy/mural/${String(i + 1).padStart(2, '0')}.jpg`),
}

/** Título do rodapé na versão B: o tagline do rodapé da Rilla legacy */
export const legacyFooterTitle = 'O software líder de visita de campo virtual\npara vendas externas e serviços'
