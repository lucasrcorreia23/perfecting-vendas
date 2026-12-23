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

- **Next.js 16** (App Router) · **React 19** · **TypeScript**
- **Tailwind CSS v4** — tokens da marca em `app/globals.css` (`@theme`) e `tailwind.config.ts`
- **GSAP 3.15** (`ScrollSmoother`, `ScrollTrigger`, `SplitText`) via `@gsap/react`
- **Fontes:** Manrope (Google) + Garnett (local, `public/fonts/garnett`)

## Estrutura

- `app/page.tsx` — monta as 11 seções: Hero, Comparison (o problema), Solution (gestor/vendedor), Steps (como funciona), Manager (painel web do gestor), Crm, Features, Trust, Audience, Faq, FinalCta.
- `components/sections/*` — uma seção por arquivo, com a copy dentro. **Comparison** e **Steps** são pinadas no desktop.
- `lib/brand.ts` — nome e rótulos do produto em um lugar só.
- `components/ui/Logo.tsx` — logotipo do Header e do Footer (ver "Logotipo" abaixo).
- `components/ui/PhoneFrame.tsx` — moldura de celular com as telas reais do app (`public/app`). `HeroPhone.tsx` ficou sem uso depois que o hero passou ao formato da `/coaching-de-campo`.
- `components/fx/FlutedGlass.tsx`, `components/ui/HighlightTitle.tsx`, `PhotoMarquee.tsx`, `PartnersStrip.tsx` — peças do hero (vidro canelado, título com bloco laranja, faixa de fotos e faixa de logos), portadas do `lp-perfecting`.
- `components/providers/SmoothScrollProvider.tsx` — motor de scroll suave + parallax (`data-speed`).
- `components/anim/*` — `Reveal` (fade-up on-scroll), `SplitHeading` (SplitText por palavra).
- `components/ui/*` — `CtaButton`, `SectionLabel`, `Logo`, `PhoneFrame`, `HeroPhone`.
- `components/layout/*` — `Header` (navbar em vidro escuro, um CTA), `Footer`, `WhatsAppModal`.
- `lib/whatsapp.ts` — número e montagem do deeplink. `lib/gsap.ts` — registro dos plugins.

## CTAs → WhatsApp

Os botões "Agendar uma demonstração" abrem o modal de demonstração. O botão "Falar no WhatsApp" do rodapé leva ao WhatsApp **+55 48 99918-6496** (`lib/whatsapp.ts`). Para trocar o número, edite `WHATSAPP_NUMBER`.

## Animações

- Cinematográficas no desktop (as seções do problema e de como funciona são **pinadas** com scroll-storytelling).
- Em telas `<1024px` o pin é desativado (reveals em stagger).
- `prefers-reduced-motion: reduce` desliga o ScrollSmoother e as timelines — conteúdo estático e legível.

## Logotipo

O `Logo` usa `public/brand/logon.svg`. O lettering do arquivo é branco, então ele só funciona em fundo escuro: por isso a navbar e o rodapé são escuros.

## Copy e imagens

- A copy vem do conteúdo já validado do produto de campo (`lp-perfecting-campo/frontend/content/coaching-de-campo.ts`). Regras de lá que valem aqui: "conversas elegíveis" (nunca "todas"), sem "nota/score", sem promessa de conformidade com a LGPD, app só para Android por enquanto.
- `public/app/*` — telas reais do app. `public/segmentos/*` e `public/images/campo/*` — fotos de venda presencial (créditos em `public/segmentos/CREDITOS.md` e `public/images/campo/CREDITOS.md`). `public/partners/*` — logos da faixa do hero.
- Sem números de resultado: não há métricas confirmadas do app presencial.
