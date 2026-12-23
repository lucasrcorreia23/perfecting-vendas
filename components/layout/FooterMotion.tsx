'use client'

import {ScrollTrigger, gsap, useGSAP} from '@/lib/gsap'
import {MQ_DESKTOP, MQ_REDUCED} from '@/lib/motion'
import {requestScrollTriggerRefresh} from '@/lib/motion-registry'

/**
 * Motion do rodapé, ligado ao scroll como na rilla.com.
 *
 * O título acende letra a letra e cada letra do logotipo gira em pé a partir da
 * linha de base, de rotateX(-90deg) até 0, com escalonamento entre elas. Os dois
 * efeitos seguem o scroll nos dois sentidos, e ao rolar de volta desfazem.
 * Só transform e opacity.
 *
 * Os dois terminam cedo, enquanto o rodapé ainda está entrando: o título fica
 * todo aceso quando o topo do rodapé passa de 60% da tela, e o logotipo fica
 * todo em pé assim que ele inteiro entra na tela. Antes o logotipo só
 * terminava no último pixel da página e o título só a 35% da tela, então quem
 * parava de rolar com o rodapé à vista via a segunda linha apagada e as letras
 * deitadas, como uma faixa achatada.
 */
export default function FooterMotion() {
  useGSAP(() => {
    const footer = document.querySelector<HTMLElement>('[data-site-footer]')
    if (!footer) return

    const mm = gsap.matchMedia()
    mm.add({desktop: MQ_DESKTOP, reduce: MQ_REDUCED}, (context) => {
      const {desktop, reduce} = context.conditions as {desktop: boolean; reduce: boolean}
      if (!desktop || reduce) return

      const triggers: ScrollTrigger[] = []

      const chars = footer.querySelectorAll<HTMLElement>('[data-footer-char]')
      if (chars.length) {
        // Estado inicial explícito: com stagger e scrub, o fromTo só o aplicaria
        // ao primeiro alvo e o resto do título já nasceria aceso.
        gsap.set(chars, {opacity: 0.18})
        const tween = gsap.to(chars, {
          opacity: 1,
          ease: 'none',
          duration: 0.3,
          stagger: 0.02,
          scrollTrigger: {
            trigger: footer,
            // clamp(): numa página curta os pontos nunca passam do scroll máximo
            start: 'clamp(top bottom)',
            end: 'clamp(top 60%)',
            scrub: true,
            invalidateOnRefresh: true,
            // Último da página: mede depois dos pins acima, que podem ser criados depois.
            refreshPriority: -1,
          },
        })
        if (tween.scrollTrigger) triggers.push(tween.scrollTrigger)
      }

      const wordmark = footer.querySelector<HTMLElement>('[data-footer-wordmark]')
      const letters = footer.querySelectorAll<HTMLElement>('[data-footer-letter]')
      if (wordmark && letters.length) {
        gsap.set(letters, {rotateX: -90})
        const tween = gsap.to(letters, {
          rotateX: 0,
          ease: 'power2.out',
          stagger: 0.12,
          scrollTrigger: {
            trigger: wordmark,
            // gira enquanto entra e termina quando a base dele chega à tela
            start: 'clamp(top bottom)',
            end: 'clamp(bottom bottom)',
            scrub: true,
            invalidateOnRefresh: true,
            refreshPriority: -1,
          },
        })
        if (tween.scrollTrigger) triggers.push(tween.scrollTrigger)
      }

      // Garantia no fim da página: se algo mudou a altura sem refresh (imagem,
      // seção carregada depois, troca de rota) e os pontos ficaram depois do
      // scroll máximo, chegar ao fundo remede tudo. Com os fins em clamp(), o
      // refresh no fundo leva os dois efeitos ao estado final.
      let healing = false
      const onScroll = () => {
        if (healing) return
        if (window.scrollY < ScrollTrigger.maxScroll(window) - 2) return
        if (triggers.every((t) => t.progress >= 1)) return
        healing = true
        requestScrollTriggerRefresh(0)
        window.setTimeout(() => (healing = false), 200)
      }
      window.addEventListener('scroll', onScroll, {passive: true})

      // Altura do rodapé muda com as fontes, e a da página com as imagens:
      // recalcula os pontos depois delas.
      document.fonts.ready.then(() => ScrollTrigger.refresh())
      const onLoad = () => ScrollTrigger.refresh()
      if (document.readyState !== 'complete') window.addEventListener('load', onLoad, {once: true})

      // O rodapé vive no layout raiz e sobrevive à troca de rota: sem isso os
      // pontos ficam medidos na página anterior. Vindo de uma página mais alta
      // (o /roleplay, com pins), o início cai depois do scroll máximo da nova e
      // o título e o logotipo travam no estado inicial. Mesmo vale para
      // conteúdo que muda de altura depois do carregamento.
      const main = document.querySelector('main')
      let lastHeight = main?.scrollHeight ?? 0
      const observer = new ResizeObserver(() => {
        const height = main?.scrollHeight ?? 0
        // Guard de altura: o refresh redimensiona o pin-spacer e reentraria em loop.
        if (height === lastHeight) return
        lastHeight = height
        requestScrollTriggerRefresh()
      })
      if (main) observer.observe(main)

      return () => {
        observer.disconnect()
        window.removeEventListener('scroll', onScroll)
        window.removeEventListener('load', onLoad)
      }
    })
  })

  return null
}
