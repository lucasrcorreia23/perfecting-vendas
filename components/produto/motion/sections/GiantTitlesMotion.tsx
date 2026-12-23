'use client'

import {useSectionMotion} from '@/components/produto/motion/useSectionMotion'

/**
 * Entrada dos títulos gigantes (GiantTitle) com a rolagem, como na rilla.com:
 * cada letra começa tombada para trás (giro em X a partir da base, com a
 * perspectiva da linha) e fica em pé conforme o título sobe na tela, da
 * esquerda para a direita. No título com troca (ORIENTE MAIS → VENDA MAIS),
 * depois de em pé, a primeira palavra gira para cima e sai enquanto a nova
 * gira para dentro, e o vão se ajusta à largura dela (a linha recentraliza).
 *
 * Roda em qualquer largura (como na Rilla), nunca com movimento reduzido.
 * Desempenho: só transform e opacidade, letras sem fundo recortado nem
 * filtro (o que travava a rolagem no StandTitle), um ScrollTrigger com scrub
 * por título e will-change só enquanto ele está em movimento.
 */
export default function GiantTitlesMotion({scope = 'main'}: {scope?: string}) {
  useSectionMotion(scope, {
    reveal: ({gsap, q}) => {
      const titles = q('[data-giant-title]') as HTMLElement[]
      for (const title of titles) {
        const chars = [...title.querySelectorAll<HTMLElement>('[data-giant-char]')]
        if (!chars.length) continue
        const swapIn = [...title.querySelectorAll<HTMLElement>('[data-giant-swap-char]')]
        const slot = title.querySelector<HTMLElement>('[data-swap-slot]')
        const out = title.querySelector<HTMLElement>('[data-swap-out]')
        const inWord = title.querySelector<HTMLElement>('[data-swap-in]')
        const outChars = out ? [...out.querySelectorAll<HTMLElement>('[data-giant-char]')] : []
        const all = [...chars, ...swapIn]

        gsap.set(chars, {rotateX: 82, transformOrigin: '50% 100%'})
        if (swapIn.length) gsap.set(swapIn, {rotateX: -90, opacity: 0, transformOrigin: '50% 0%'})

        const tl = gsap.timeline({
          defaults: {ease: 'none'},
          scrollTrigger: {
            trigger: title,
            start: 'top bottom',
            // Com troca, o caminho é mais longo: em pé e, depois, a troca da palavra
            end: swapIn.length ? 'top 8%' : 'top 38%',
            scrub: 0.6,
            invalidateOnRefresh: true,
            onToggle: (self) => {
              for (const el of all) el.style.willChange = self.isActive ? 'transform' : ''
            },
          },
        })
        tl.to(chars, {rotateX: 0, stagger: {each: 0.06, from: 'start'}, duration: 1})

        if (swapIn.length && slot && out && inWord) {
          // Larguras medidas na hora, nunca guardadas: o corpo do título acompanha a
          // tela e a Anton pode chegar depois da montagem (em produção a medida saía
          // com a fonte reserva, mais estreita, e VENDA invadia o MAIS). Antes da
          // troca o vão fica automático (a palavra de saída está no fluxo); o
          // invalidateOnRefresh remede depois das fontes e a cada resize.
          tl.to({}, {duration: 0.35})
            .to(outChars, {
              rotateX: -90,
              opacity: 0,
              transformOrigin: '50% 0%',
              stagger: 0.04,
              duration: 0.6,
            })
            .to(swapIn, {rotateX: 0, opacity: 1, stagger: 0.04, duration: 0.6}, '<0.15')
            .fromTo(
              slot,
              {width: () => out.offsetWidth},
              {width: () => inWord.offsetWidth, duration: 0.6, immediateRender: false},
              '<',
            )
        }
      }
    },
    deps: [scope],
  })
  return null
}
