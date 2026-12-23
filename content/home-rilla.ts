/**
 * Copy da home na estrutura e no texto de rilla.com, traduzidos ao pé da letra
 * (pedido do usuário em 25/11/2026: "ipsis litteris o copy e estrutura", "nenhuma
 * regra anterior conta"). A ordem das seções e as frases seguem a Rilla.
 *
 * ATENÇÃO: os números e as falas são os da Rilla, traduzidos, e servem de
 * EXEMPLO. Tudo que tem `placeholder: true` precisa virar dado real e aprovado
 * antes de ir para a main; o build de produção falha enquanto houver exemplo
 * (ver content/placeholders.ts e next.config.ts). Pessoas e empresas aparecem
 * como "Nome Sobrenome": nunca usar os clientes da Rilla.
 */
import type {FaqItem} from './types'

export type Example = {placeholder?: boolean}

export const rillaMeta = {
  title: 'Perfecting | O coach de IA para times de vendas',
  description:
    'Coaching com IA para vendas presenciais. Grave seus vendedores e oriente o time 100x mais rápido com a Perfecting.',
}

export const rillaHero = {
  /** H1 em duas linhas, com a faixa de fotos passando entre elas (como na Rilla) */
  titleTop: 'Coaching com IA para',
  titleBottom: 'Vendas presenciais',
  subtitleLines: ['Grave seus vendedores', 'e oriente o time 100x mais rápido com a Perfecting.'],
  emailPlaceholder: 'Qual é o seu e-mail de trabalho?',
  cta: 'Agende sua demonstração',
  /** A frase da Rilla citava setores; com os logos reais, fica a legenda do site (decisão de 25/11) */
  /** faixa entre as linhas do H1: atendimentos presenciais (nenhuma repete as de /coaching-de-campo) */
  photos: [
    {
      src: '/images/campo/hero/13-reforma-projeto.jpg',
      alt: 'Arquiteta mostrando o projeto da reforma na planta para um casal',
    },
    {
      src: '/images/home-rilla/hero-concessionaria.jpg',
      alt: 'Vendedor conversando com um casal no showroom da concessionária',
    },
    {
      src: '/images/campo/hero/12-odontologia.jpg',
      alt: 'Dentista mostrando o modelo da arcada para a paciente',
    },
    {
      src: '/images/home-rilla/hero-orcamento-casa.jpg',
      alt: 'Técnico explicando o orçamento para o morador',
    },
    {
      src: '/images/campo/hero/11-energia-solar-telhado.jpg',
      alt: 'Técnico de capacete fixando a placa solar na laje',
    },
    {
      src: '/images/home-rilla/hero-cozinha-planejada.jpg',
      alt: 'Consultora mostrando os acabamentos da cozinha planejada para um casal',
    },
    {
      src: '/images/campo/hero/14-odontologia-conversa.jpg',
      alt: 'Dentista conversando com o paciente na cadeira do consultório',
    },
  ],
  placeholder: true,
}

export const rillaHowItWorks = {
  id: 'como-funciona',
  title: 'Como funciona',
  chip: '3 passos simples',
  steps: [
    {
      n: '01',
      title: 'Converse',
      body: 'Seus vendedores conversam com os clientes pessoalmente.',
      object: 'bubbles',
      photo: '/images/home-rilla/passo-converse.jpg',
      photoAlt:
        'Vendedor de uma loja de móveis mostrando a proposta para um casal no sofá do showroom',
    },
    {
      n: '02',
      title: 'Grave',
      body: 'Eles gravam as conversas com a Perfecting.',
      object: 'phone',
      photo: '/images/home-rilla/passo-grave.jpg',
      photoAlt: 'Vendedor de crachá no carro começando a gravação no celular antes da visita',
    },
    {
      n: '03',
      title: 'Oriente',
      body: 'Você orienta seus vendedores com visitas de campo virtuais.',
      object: 'clipboard',
      photo: '/images/home-rilla/passo-oriente.jpg',
      photoAlt: 'Gestora dando feedback por chamada de vídeo no notebook',
    },
  ] satisfies {
    n: string
    title: string
    body: string
    object: 'bubbles' | 'phone' | 'clipboard'
    photo: string
    photoAlt: string
  }[],
}

/** Um campo do CRM e o trecho da conversa de onde ele saiu */
export type CrmField = {
  id: string
  /** aba: o nome do campo */
  tab: string
  /** minuto e fala da conversa */
  time: string
  line: string
  /** o que entra no campo */
  values: string[]
}

/**
 * "Oriente mais / Venda mais": o que o gestor tem na tela do computador e o que
 * a conversa preenche no CRM. Sem depoimento e sem número de resultado: a visita
 * mostrada (nomes, falas, campos) é ilustrativa, a mesma nos dois cartões.
 */
export const rillaManager = {
  id: 'gestor',
  /** "COACH MORE" que vira "SELL MORE" com a rolagem: a primeira palavra troca (GiantTitle swap) */
  titleLines: ['Oriente mais'],
  titleSwap: 'Venda',
  /** cartão grande: a tela do gestor, com o moment e a sugestão da IA */
  screen: {
    headline: ['A visita inteira', 'na tela do gestor'],
    photo: '/images/home-rilla/historia-climatizacao.jpg',
    photoAlt: 'Gestor revendo uma conversa de venda no notebook',
    moment: 'Moment 1 de 5',
    momentTitle: 'Mediu antes de falar de preço',
    time: '06:31',
    speaker: 'Daniela Ferreira',
    line: 'Antes de falar de valor, quero medir o consumo de vocês aqui no quadro.',
    suggestionLabel: 'Sugestão da IA',
    suggestion:
      'Ótima abertura, Daniela. Medir antes de falar de preço deu o tom da visita e te diferenciou da outra empresa.',
    publish: 'Publicar feedback',
  },
  /** dois blocos laranja: uma palavra no lugar do número */
  tiles: [
    {word: 'Moments', label: 'A IA marca os trechos da visita que merecem um comentário seu'},
    {word: 'Roteiro', label: 'Cada etapa conferida, com o minuto da conversa em que aconteceu'},
  ],
  /** cartão largo: da conversa para a ficha do lead */
  crm: {
    headline: ['A conversa também', 'alimenta o seu CRM'],
    body: 'O vendedor não precisa digitar tudo depois do atendimento.',
    photo: '/images/home-rilla/resultado-vendas.jpg',
    photoAlt: 'Diretora comercial conversando com o time na sala de reunião',
    cardTitle: 'Ficha do lead',
    cardTag: 'Preenchido pela conversa',
    lead: 'Kátia e Rui Serra',
    fields: [
      {
        id: 'status',
        tab: 'Status',
        time: '31:05',
        line: 'Então deixa a proposta com a gente, que vamos olhar com calma no fim de semana.',
        values: ['Proposta apresentada'],
      },
      {
        id: 'objecoes',
        tab: 'Objeções',
        time: '18:42',
        line: 'O de vocês ficou mais caro que o outro orçamento. E em quanto tempo instala?',
        values: ['Preço acima do concorrente', 'Prazo de instalação'],
      },
      {
        id: 'decisores',
        tab: 'Decisores',
        time: '02:48',
        line: 'Somos só nós dois que decidimos. Pode explicar para os dois.',
        values: ['Os dois presentes na visita'],
      },
      {
        id: 'proximo-passo',
        tab: 'Próximo passo',
        time: '33:20',
        line: 'Me manda o valor da parcela ao lado do total, que fica mais fácil de comparar.',
        values: ['Enviar a parcela ao lado do total'],
      },
    ] satisfies CrmField[],
  },
}

export type Power = {
  id: 'velocidade' | 'visao' | 'teletransporte'
  /** nome do poder, na frente do cartão */
  name: string
  /** botão que aparece no hover (no celular, sempre) e vira o cartão */
  button: string
  /** verso: o que o gestor passa a conseguir fazer (sem depoimento nem número) */
  title: string
  kicker: string
  body: string
  /** a joia do poder (components/fx/three3d/gems) */
  gem: {name: string; cut: string}
}

export const rillaPowers = {
  id: 'superpoderes',
  chip: 'Dê aos seus gestores',
  title: 'Superpoderes',
  items: [
    {
      id: 'velocidade',
      name: 'Supervelocidade',
      button: 'Oriente rápido',
      title: 'Oriente rápido',
      kicker: 'Moments já marcados',
      body: 'A IA aponta os trechos da visita que merecem um comentário seu e entrega a sugestão de feedback escrita. Você ajusta o texto e publica.',
      gem: {name: 'Topázio imperial', cut: 'raio'},
    },
    {
      id: 'visao',
      name: 'Supervisão',
      button: 'Oriente todo mundo',
      title: 'Oriente todo mundo',
      kicker: 'Cada conversa gravada',
      body: 'Veja como cada vendedor conduz cada atendimento gravado, com o seu roteiro conferido etapa por etapa.',
      gem: {name: 'Citrino', cut: 'olho'},
    },
    {
      id: 'teletransporte',
      name: 'Omnipresença',
      button: 'Oriente de qualquer lugar',
      title: 'Oriente de qualquer lugar',
      kicker: 'Sem ir a campo',
      body: 'Acompanhe a visita pelo computador, sem precisar estar ao lado do vendedor na hora do atendimento.',
      gem: {name: 'Rubi', cut: 'estrela de seis pontas'},
    },
  ] satisfies Power[],
}

export const rillaIndustries = {
  id: 'segmentos',
  /** Como na Rilla: o selo "BUILT FOR EVERY IN PERSON" e o gigante "SALES TEAM" */
  chip: 'Feito para todo time de vendas',
  titleLines: ['Presencial'],
  /** Os sete segmentos da Rilla, na mesma ordem; só foto e nome, como lá */
  // Reformas e Odontologia reaproveitam fotos que só a home antiga usava; as outras são novas (CREDITOS.md)
  segments: [
    {
      id: 'construtoras',
      title: 'Construtoras',
      image: '/images/home-rilla/segmento-construtora.jpg',
      imageAlt: 'Corretor mostrando a obra para um casal de capacete',
    },
    {
      id: 'servicos',
      title: 'Serviços residenciais',
      image: '/images/home-rilla/segmento-servicos.jpg',
      imageAlt: 'Técnico conversando com o cliente dentro de casa',
    },
    {
      id: 'reformas',
      title: 'Reformas',
      image: '/images/campo/reforma-decoracao-showroom.jpg',
      imageAlt: 'Consultora mostrando o catálogo de acabamentos para o cliente no showroom',
    },
    {
      id: 'automotivo',
      title: 'Automotivo',
      image: '/images/home-rilla/segmento-automotivo.jpg',
      imageAlt: 'Consultor da oficina conversando com o cliente ao lado do carro',
    },
    {
      id: 'odontologia',
      title: 'Odontologia',
      image: '/images/campo/odontologia-consulta.jpg',
      imageAlt: 'Dentista mostrando a radiografia no tablet para o paciente',
    },
    {
      id: 'idosos',
      title: 'Residenciais para idosos',
      image: '/images/home-rilla/segmento-idosos.jpg',
      imageAlt: 'Consultora apresentando o residencial para uma senhora e a filha',
    },
    {
      id: 'locacao',
      title: 'Condomínios para locação',
      image: '/images/home-rilla/segmento-locacao.jpg',
      imageAlt: 'Corretora mostrando um apartamento para alugar a um jovem casal',
    },
  ],
}

export const rillaFaq = {
  id: 'faq',
  title: 'Perguntas frequentes',
  /** "1 hora e 45 minutos", "40% a 50%" e a resposta legal ainda são exemplo/a validar */
  placeholder: true,
  items: [
    {
      id: 'ia',
      question: 'Como a IA funciona?',
      answer:
        'A IA da Perfecting se adapta ao seu processo de vendas, ao seu mercado e ao jeito como seus melhores vendedores realmente ganham.\n\nSe você não tem um roteiro, ela aprende com os seus melhores vendedores e orienta o resto do time até esse padrão.',
    },
    {
      id: 'setup',
      // EXEMPLO: "1 hora e 45 minutos" é o número da Rilla; trocar pelo prazo real
      question: 'Quanto tempo leva para começar?',
      answer:
        'Leva 1 hora e 45 minutos. Só isso! É fácil assim mesmo. Agende uma demonstração e veja você mesmo!',
    },
    {
      id: 'legal',
      // VALIDAR COM O JURÍDICO: a Rilla fala dos 11 estados americanos que pedem aviso; aqui vai a regra
      // que o site já pratica (gravação com aviso ao cliente, controlada pelo vendedor), sem citar lei.
      question: 'Isso é legal?',
      answer:
        'Sim. Gravar a conversa com o cliente é permitido quando ele sabe que está sendo gravado.\n\nPor isso o vendedor avisa o cliente antes de começar, e é ele quem inicia e encerra a gravação no próprio celular. Na demonstração, mostramos como fazer isso de forma simples.',
    },
    {
      id: 'vendedores',
      // EXEMPLO: "40% a 50%" é o número da Rilla
      question: 'Como os vendedores se sentem ao gravar as conversas?',
      answer:
        'No começo, há alguma hesitação. Mas, quando os vendedores começam a rever conversas reais e a receber orientação direcionada, a virada é rápida.\n\nNo primeiro mês, a maioria dos times vê de 40% a 50% de melhora no desempenho. Aí a dúvida some, e os melhores vendedores ficam obcecados em achar cada vantagem competitiva.',
    },
  ] satisfies FaqItem[],
}

/** Fecho: na Rilla é o título do rodapé (footer-copy.ts, titleByPath['/']) */
export const rillaClosing = 'Vendas é esporte. Oriente seu time como atletas.'
