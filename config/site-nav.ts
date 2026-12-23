/** Menu global: header (desktop e mobile) e rodapé leem daqui. */
export type NavLink = {label: string; href: string; description?: string}

/**
 * Item de grupo. Os campos além de NavLink só aparecem no megamenu do desktop:
 * o drawer mobile e o rodapé continuam lendo label, href e description.
 */
export type NavGroupItem = NavLink & {
  /** Foto da coluna da direita. Decorativa: o link ao lado já diz tudo, então
   * a foto não leva alt. */
  preview?: {
    src: string
    /** object-position da foto recortada na moldura. */
    position?: string
  }
}
export type NavGroup = {label: string; items: NavGroupItem[]}
export type NavEntry = NavLink | NavGroup

export function isNavGroup(entry: NavEntry): entry is NavGroup {
  return 'items' in entry
}

export const productNav: NavGroup = {
  label: 'Produto',
  items: [
    {
      label: 'Visita de Campo Virtual',
      href: '/coaching-de-campo',
      description: 'Acompanhe seu time mesmo a distância',
      preview: {
        src: '/images/nav/campo-visita.jpg',
        position: '50% 40%',
      },
    },
    {
      label: 'Roleplay',
      href: '/roleplay',
      description: 'Prática de vendas por voz com IA',
      preview: {
        src: '/images/nav/roleplay-escritorio.jpg',
        position: '45% 50%',
      },
    },
  ],
}

// A home é a página da empresa; cada produto tem a sua. A Visita de Campo Virtual
// vem primeiro no menu: é o produto principal (dossiê v8.0, §30).
export const siteNav: NavEntry[] = [
  {label: 'Início', href: '/'},
  productNav,
  {label: 'Blog', href: '/blog'},
]

export const LOGIN_URL = 'https://app.perfecting.com.br'
export const LOGIN_LABEL = 'Entrar'

/** Rodapé: colunas de links visíveis em todo breakpoint, espelhando o menu do topo. */
export const footerNavGroups: NavGroup[] = [
  {
    label: 'Produto',
    items: [
      {label: 'Visita de Campo Virtual', href: '/coaching-de-campo'},
      {label: 'Roleplay', href: '/roleplay'},
    ],
  },
  {
    label: 'Empresa',
    items: [
      {label: 'Início', href: '/'},
      {label: 'Blog', href: '/blog'},
    ],
  },
]

// Esta LP não tem as páginas legais: os links apontam para o site principal.
export const footerLegal: NavLink[] = [
  {label: 'Privacidade', href: 'https://perfecting.com.br/privacidade'},
  {label: 'Termos de uso', href: 'https://perfecting.com.br/termos'},
]

/** Página ativa: rota exata ou seção (ex.: /blog/post dentro de /blog). */
export function isActivePath(pathname: string, href: string): boolean {
  if (href === '/') return pathname === '/'
  return pathname === href || pathname.startsWith(`${href}/`)
}
