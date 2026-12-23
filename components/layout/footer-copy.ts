/** Texto do rodapé, que é o único convite de fechamento das páginas. */
export const footerCopy = {
  /** Título por rota (dossiê de marketing v8.0). A assinatura é o fecho institucional. */
  /** \n: "Venda melhor." sozinho na segunda linha */
  title: 'Acompanhe mais. Oriente melhor.\nVenda melhor.',
  titleByPath: {
    // Versões espelhadas da Rilla (25/11/2026): o fecho de rilla.com e o tagline do rodapé da legacy
    '/': 'Vendas é esporte. Oriente seu time como atletas.',
    '/lab/home-2': 'O software líder de visita de campo virtual\npara vendas externas e serviços',
    // Como na página de ridealong da Rilla: o mesmo fecho da home, para as duas conversarem
    '/coaching-de-campo': 'Vendas é esporte. Oriente seu time como atletas.',
    '/roleplay': 'Venda se aprende na prática. Treine antes da conversa que importa.',
  } as Record<string, string>,
  cta: 'Agendar demonstração',
  copyright: '© 2026 Perfecting',
}
