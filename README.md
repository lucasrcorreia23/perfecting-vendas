# LP do app presencial — Perfecting

Landing page do app presencial de coaching da Perfecting (o vendedor grava o atendimento cara a cara pelo celular; o gestor orienta pelo trecho da conversa). Next.js 16 + Tailwind v4 + GSAP, com o acento laranja e o grafite do app. Projeto **independente** do `lp-perfecting`.

## Rodar

```bash
npm install
npm run dev      # http://localhost:3000
npm run build    # build de produção
npm run lint
npm run type-check
```

## Stack

Next.js 16 (App Router), React 19, Tailwind CSS v4, GSAP (títulos e movimento), Lenis (rolagem suave) e three.js (objetos 3D dos passos e joias).

## Estrutura

A página é a home da branch `preview/home-campo` do site principal, trazida para cá com um único CTA.

- `app/page.tsx`: ordem das seções: hero, como funciona (3 passos), "Oriente mais / Venda mais" (tela do gestor e CRM), superpoderes, segmentos e FAQ. O fecho fica no rodapé.
- `content/home-rilla.ts`: toda a copy da página.
- `components/home-rilla/`: hero, passos, `ManagerBento` (tela do gestor e CRM) e superpoderes.
- `components/layout/`: navbar (logo e CTA, sem menu nem login), rodapé e o modal de demonstração.

## CTA

O único CTA é "Agendar demonstração" (`components/produto/DemoCta.tsx`). Ele abre o `WhatsAppModal`, que envia o lead para `/api/lead`.

## Copy e imagens

- Sem depoimentos e sem números de resultado: não há falas autorizadas nem métricas confirmadas. A visita mostrada na tela do gestor e na ficha do lead é ilustrativa.
- O FAQ ainda tem respostas marcadas como exemplo em `content/home-rilla.ts` (`placeholder: true`).
- Créditos das fotos: `public/images/campo/CREDITOS.md` e `public/images/home-rilla/CREDITOS.md`.
