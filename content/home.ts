/**
 * Copy da home. Desde 24/11/2026 a home usa a estrutura da página Coaching de
 * campo de produção (hero, como funciona, para quem, FAQ), com a mensagem
 * revista pelo Thiago: benefício primeiro (performance do time), depois o como.
 *
 * Estrutura: hero (promessa) -> como funciona, já com o app -> benefícios (tríade,
 * com depoimento) -> quem vende cara a cara (carrossel) -> Roleplay -> FAQ. A
 * assinatura "Acompanhe mais. Oriente melhor. Venda melhor." fecha a página no
 * rodapé (components/layout/footer-copy.ts).
 *
 * Regras que seguem valendo: não prometer gravar todas as conversas; sem números
 * sem evidência própria (nada de "100x", "8x", "100%"); nada de "nota/score";
 * sem teste grátis (o CTA é "Agendar demonstração").
 */
import type {FaqItem} from './types'

export const homeMeta = {
  title: 'Visita de Campo Virtual: coach de IA para vendas presenciais | Perfecting',
  description:
    'Aumente a performance de vendas presenciais com coach de IA. Com a Visita de Campo Virtual, a Perfecting analisa as conversas reais do time de campo e mostra ao gestor o que orientar, sem ir junto em cada visita.',
}

export const homeHero = {
  /** o público, dentro do h1; a categoria está no próprio título */
  tagline: 'Para gestores de times de campo',
  /** benefício primeiro, depois o como (headline 1 do Thiago, 24/11/2026); em duas linhas, no tamanho menor do hero */
  titleLines: ['Aumente a performance de vendas', 'presenciais com *coach de IA*'],
  subtitle:
    'Com a Visita de Campo Virtual, a Perfecting analisa as conversas reais do seu time e mostra o que orientar. Cada vendedor evolui visita após visita, sem você precisar ir junto.',
  ctaPrimary: 'Testar 30 dias grátis',
  ctaSecondary: {label: 'Agendar demonstração', href: '/demo'},
}

/**
 * Como funciona, em três passos, já com o app: os três cartões têm a mesma
 * composição, e `scene` é o trecho do app que aparece no cartão, feito com os
 * componentes reais do Perfecting Field (components/home/HowItWorksScenes). Sem
 * foto, sem cartão que vira e sem ilustração no canto (rejeitados em 24/11/2026).
 */
export const homeHowItWorks = {
  id: 'como-funciona',
  title: 'Como funciona',
  titleLines: ['Como funciona'],
  steps: [
    {
      id: 'conversa',
      label: 'Conversa',
      body: 'Seu vendedor atende cara a cara, como sempre, com o app gravando no bolso.',
      scene: 'recording',
    },
    {
      id: 'analisa',
      label: 'Analisa',
      body: 'A IA transcreve a conversa e confere o seu roteiro, item por item.',
      scene: 'checklist',
    },
    {
      id: 'orienta',
      label: 'Orienta',
      body: 'O gestor vê onde o time trava e dá o feedback com o trecho da conversa.',
      scene: 'team',
    },
  ] satisfies {id: string; label: string; body: string; scene: 'recording' | 'checklist' | 'team'}[],
}

/**
 * Benefícios: a tríade do pitch (visibilidade, tempo, dados), um cartão por
 * benefício no formato da página de produto da Rilla: rótulo, frase grande,
 * pontos e um trecho do app (`scene`, em components/home/BenefitScenes). Sem os
 * números da Rilla ("100x", "8x", "100%").
 */
export const homeBenefits = {
  id: 'beneficios',
  title: 'O que muda no seu time de campo',
  titleLines: ['O que muda no', 'seu time de campo'],
  items: [
    {
      id: 'visibilidade',
      label: 'Visibilidade',
      title: 'Veja como cada vendedor conduz a conversa.',
      body: 'As visitas gravadas chegam até você com o roteiro já conferido, sem ir junto em cada uma.',
      points: ['As visitas do time em uma lista só', 'Filtro por vendedor e por unidade', 'O roteiro cumprido em cada visita'],
      scene: 'visits',
    },
    {
      id: 'tempo',
      label: 'Tempo',
      title: 'Dê o feedback em minutos, não em uma tarde.',
      body: 'A IA aponta o trecho que importa. Você abre a fala exata e orienta, sem ouvir a gravação inteira.',
      points: ['Cada item do roteiro leva ao trecho da conversa', 'Transcrição com as falas separadas', 'Feedback com a fala do cliente, não de memória'],
      scene: 'transcript',
    },
    {
      id: 'dados',
      label: 'Dados',
      title: 'Saiba onde o time mais trava.',
      body: 'O roteiro cumprido por etapa mostra o ponto fraco do time, e o treinamento parte dali.',
      points: ['O roteiro por etapa, do time e de cada vendedor', 'A evolução semana a semana', 'A etapa mais fraca em destaque'],
      scene: 'stages',
    },
  ] satisfies {id: string; label: string; title: string; body: string; points: string[]; scene: 'visits' | 'transcript' | 'stages'}[],
}

/**
 * Depoimentos. ATENÇÃO: são PROVISÓRIOS, inventados só para o layout (pedido do
 * usuário em 24/11/2026): frases, nomes e fotos (retratos de banco de imagens,
 * ver public/images/home/CREDITOS.md; não são clientes). Trocar por falas reais
 * e autorizadas antes de qualquer publicação na main; enquanto `placeholder` for
 * true, o cartão mostra o aviso "Depoimento de exemplo".
 */
export const homeTestimonials = {
  id: 'depoimentos',
  items: [
    {
      id: 'visita',
      quote: 'Antes eu só sabia da visita pelo relato do vendedor. Agora abro o trecho da conversa e vejo o que aconteceu.',
      author: 'Nome Sobrenome',
      role: 'Cargo · Empresa',
      photo: '/images/home/depoimentos/exemplo-1-retrato.jpg',
      placeholder: true,
    },
    {
      id: 'feedback',
      quote: 'O feedback que eu levava uma tarde para preparar agora sai entre uma reunião e outra.',
      author: 'Nome Sobrenome',
      role: 'Cargo · Empresa',
      photo: '/images/home/depoimentos/exemplo-2-retrato.jpg',
      placeholder: true,
    },
    {
      id: 'etapa',
      quote: 'Descobrimos que a maioria do time pulava a mesma etapa. O treinamento do mês saiu daí.',
      author: 'Nome Sobrenome',
      role: 'Cargo · Empresa',
      photo: '/images/home/depoimentos/exemplo-3-retrato.jpg',
      placeholder: true,
    },
  ],
}

/**
 * Quem vende cara a cara, numa faixa que corre sem parar, sem esvanecer nas
 * pontas (com o mouse em cima ela para e aparecem setas; dá para arrastar). O
 * título fica sobre a foto e o texto sai dele no hover. Mercados em que
 * a conta fecha: saíram varejo de loja e franquias (decisão do Thiago,
 * 24/11/2026). Nenhuma foto repete as do carrossel do hero (HeroPhotos).
 */
export const homeAudience = {
  id: 'para-quem',
  title: 'Quem vende cara a cara',
  /** título numa linha e descrição em outra (no desktop) */
  titleLines: ['Quem vende cara a cara'],
  subtitle: 'Onde o gestor não consegue estar em cada atendimento, o critério da empresa vai junto com o vendedor.',
  segments: [
    {
      id: 'vendas-externas',
      image: '/images/campo/vendas-externas-visita.jpg',
      imageAlt: 'Consultora apresentando a proposta no tablet para um casal na visita',
      title: 'Vendas externas e visitas',
      body: 'Visitas de rua e de campo acompanhadas sem o gestor precisar ir junto.',
    },
    {
      id: 'servicos-em-casa',
      image: '/images/campo/hero/03-eletricista.jpg',
      imageAlt: 'Eletricista revisando o quadro de energia na casa do cliente',
      title: 'Serviços na casa do cliente',
      body: 'Do diagnóstico ao orçamento, com o mesmo roteiro em cada técnico.',
    },
    {
      id: 'reforma-decoracao',
      image: '/images/campo/reforma-decoracao-showroom.jpg',
      imageAlt: 'Consultora mostrando o catálogo de acabamentos para o cliente no showroom',
      title: 'Reforma e decoração',
      body: 'Do projeto ao orçamento, a conversa com o cliente conferida pelo seu roteiro.',
    },
    {
      id: 'concessionarias',
      image: '/images/campo/concessionarias-showroom.jpg',
      imageAlt: 'Vendedor apresentando o carro para um casal no showroom',
      title: 'Concessionárias',
      body: 'Do primeiro contato no showroom à negociação, com feedback por etapa.',
    },
    {
      id: 'oficinas',
      image: '/images/campo/hero/08-oficina.jpg',
      imageAlt: 'Mecânico uniformizado fazendo o diagnóstico do carro na oficina',
      title: 'Oficinas autorizadas',
      body: 'A conversa do orçamento conferida pelo padrão da marca.',
    },
    {
      id: 'odontologia',
      image: '/images/campo/odontologia-consulta.jpg',
      imageAlt: 'Dentista mostrando a radiografia no tablet para o paciente',
      title: 'Clínicas odontológicas',
      body: 'A avaliação e a apresentação do plano de tratamento, com o mesmo padrão em cada unidade.',
    },
    {
      id: 'imobiliarias',
      image: '/images/campo/imobiliarias-visita.jpg',
      imageAlt: 'Corretora mostrando o imóvel para uma família',
      title: 'Imobiliárias',
      body: 'Visitas a imóveis e propostas conferidas com os critérios da sua operação.',
    },
    {
      id: 'reunioes-b2b',
      image: '/images/campo/reunioes-b2b-sala.jpg',
      imageAlt: 'Consultor cumprimentando os clientes no fechamento da reunião',
      title: 'Reuniões B2B presenciais',
      body: 'A reunião na sala do cliente com a mesma leitura de descoberta, objeções e próximo passo.',
    },
  ],
}

export const homeFaq = {
  id: 'faq',
  title: 'Perguntas frequentes',
  items: [
    {
      id: 'o-que-faz',
      question: 'O que a Perfecting faz?',
      answer:
        'A Perfecting é um coach de IA para vendas presenciais. Na Visita de Campo Virtual, o vendedor grava o atendimento no celular, a IA confere a conversa pelo roteiro da sua empresa e o gestor recebe o que orientar, com o trecho exato da conversa.',
    },
    {
      id: 'o-que-e-gravado',
      question: 'O que é gravado e quem controla a gravação?',
      answer:
        'Só o atendimento. O vendedor inicia e encerra a gravação no próprio celular, com aviso ao cliente, e nada roda em segundo plano.',
    },
    {
      id: 'vigilancia',
      question: 'Isso não vira vigilância do time?',
      answer:
        'A Visita de Campo Virtual é feita para desenvolver. O feedback vai para o vendedor e para o gestor, e o objetivo é orientar, nunca punir. Uma conversa difícil não define o profissional.',
    },
    {
      id: 'todas',
      question: 'Preciso gravar todas as visitas?',
      answer:
        'Não. A Visita de Campo Virtual analisa as conversas elegíveis que o time grava. A ideia é o gestor acompanhar muito mais negociações do que consegue presencialmente, não substituir a presença dele nas visitas.',
    },
    {
      id: 'equipamento',
      question: 'Preciso de algum equipamento?',
      answer: 'Não. Só o celular do vendedor, com o app da Perfecting. Hoje o app está disponível para Android.',
    },
    {
      id: 'como-comecar',
      question: 'Como começar?',
      answer:
        'Agende uma demonstração. A gente entende a sua operação, monta o roteiro com você e mostra o app funcionando no seu time.',
    },
  ] as FaqItem[],
}

/* ------------------------------------------------------------------ */
/* Fora de uso desde 24/11/2026: copy das seções antigas da home       */
/* (ProblemSection, SolutionCollage, ValuePropsSection). Os componentes */
/* seguem no repositório até a decisão sobre a página de produto.      */
/* ------------------------------------------------------------------ */

export const homeProblem = {
  tag: 'O problema',
  title: 'Para vender mais, sua equipe precisa evoluir na prática',
  items: [
    {
      id: 'poucas',
      title: 'O gestor acompanha poucas negociações',
      fix: 'As conversas elegíveis chegam até você, com o trecho que importa.',
      body: 'Ele não consegue estar em todas as lojas e visitas. O que o time diz ao cliente no resto do tempo não chega até ele.',
    },
    {
      id: 'tarde',
      title: 'O feedback chega dias depois, de memória',
      fix: 'O feedback parte da conversa real, com a fala exata do cliente.',
      body: 'Sem o trecho da conversa, o vendedor não lembra o que disse e o gestor não tem o que mostrar.',
    },
    {
      id: 'generico',
      title: 'Sem prática, a orientação não vira hábito',
      fix: 'O vendedor pratica o ponto em que a venda travou antes do próximo cliente.',
      body: 'Mesmo quando o gestor acerta o ponto, o vendedor não tem onde treinar aquela conversa antes de voltar ao cliente.',
    },
  ],
}

export const homeSolution = {
  id: 'como-funciona',
  tag: 'Como funciona',
  title: 'Da conversa real ao coaching do gestor',
  lead: 'A IA confere a conversa pelo roteiro da sua empresa. O gestor decide o que orientar.',
  /**
   * Os cinco passos da Visita de Campo Virtual (§35). Texto curto de propósito:
   * quem explica é a cena do quadro ao lado (components/home/SolutionCollage).
   */
  steps: [
    {label: 'Conversa real', body: 'O vendedor atende o cliente.'},
    {label: 'Análise', body: 'A IA confere o roteiro da loja.'},
    {label: 'Evidências', body: 'O que faltou, com o trecho da conversa.'},
    {label: 'Orientação', body: 'O gestor dá o feedback.'},
    {label: 'Evolução', body: 'O vendedor aplica na próxima conversa.'},
  ],
  /** a orientação do gestor (passo 4) e a conversa seguinte (passo 5) */
  guidance: {who: 'Gestor', text: 'Quando a cliente perguntar sobre defeito, ofereça a garantia.'},
  nextTalk: {who: 'Vendedora · próxima conversa', text: '“Esse modelo tem garantia de um ano. Quer incluir?”'},
  /** A conversa em recortes (components/home/SolutionCollage): os itens do roteiro e a fala de cada um. */
  wave: {
    aria: 'Itens do roteiro marcados ao longo da conversa',
    marks: [
      {at: 0.07, label: 'Cumprimentou', done: true, quote: '“Bom dia! Eu sou a Camila. Posso te ajudar?”'},
      {at: 0.24, label: 'Perguntou o uso', done: true, quote: '“É para usar em casa ou no trabalho?”'},
      {at: 0.41, label: 'Mostrou a opção certa', done: true, quote: '“Para esse uso, este modelo resolve melhor.”'},
      {at: 0.58, label: 'Ofereceu a garantia', done: false, quote: 'A cliente perguntou “e se der defeito?”. A garantia não foi oferecida.'},
      {at: 0.75, label: 'Confirmou o pagamento', done: true, quote: '“Vai ser no cartão ou no Pix?”'},
      {at: 0.92, label: 'Combinou o próximo passo', done: false, quote: 'A cliente saiu sem data para voltar.'},
    ],
    result: '4 de 6',
    resultLabel: 'itens do roteiro cumpridos',
    /** legenda antes da primeira marca */
    idle: 'Um atendimento de 12 minutos, conferido contra o roteiro da loja.',
  },
}

/**
 * As duas soluções, em três cartazes que se empilham ao rolar (dossiê v8.0, §33
 * e §34, no formato aprovado de verbo gigante): dois da Visita de Campo Virtual, o
 * produto principal, e um do Roleplay, o complementar ("depois do feedback, vem
 * a prática"). Pouco texto: a profundidade fica na página de cada produto.
 */
export const homeValueProps = {
  id: 'solucoes',
  title: 'Duas soluções para o seu time vender melhor',
  posters: [
    {
      id: 'acompanhe',
      product: 'Visita de Campo Virtual',
      detail: '',
      verb: 'Acompanhe',
      line: 'Entenda como seu time vende em campo. As conversas comerciais reais viram evidências para o coaching, sem ir a cada loja.',
      cta: {label: 'Conhecer a Visita de Campo Virtual', href: '/coaching-de-campo'},
      demo: true,
      photo: {src: '/images/home/segmento-varejo.jpg', alt: 'Vendedora mostrando um produto para um casal na loja de móveis', position: '50% 20%'},
    },
    {
      id: 'oriente',
      product: 'Visita de Campo Virtual',
      detail: 'Para o gestor',
      verb: 'Oriente',
      line: 'Dê um feedback mais específico, com o trecho da conversa e o item do roteiro que faltou.',
      cta: {label: 'Ver como funciona', href: '/coaching-de-campo#como-funciona'},
      demo: false,
      photo: {src: '/images/home/gestor-loja.jpg', alt: 'Gerente da loja conferindo uma peça com a vendedora', position: '50% 35%'},
    },
    {
      id: 'pratique',
      product: 'Roleplay',
      detail: '',
      verb: 'Pratique',
      line: 'Depois do feedback, vem a prática. O vendedor simula a conversa por voz com um comprador de IA antes do próximo cliente.',
      cta: {label: 'Conhecer o Roleplay', href: '/roleplay'},
      demo: false,
      photo: {src: '/images/nav/roleplay-escritorio.jpg', alt: 'Dois vendedores com fone de ouvido treinando a conversa', position: '50% 35%'},
    },
  ],
}

