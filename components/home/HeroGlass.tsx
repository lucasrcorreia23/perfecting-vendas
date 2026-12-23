'use client'

import FlutedGlass from '@/components/fx/FlutedGlass'

/**
 * Hero centralizado: a luz vive nas duas laterais e se dissolve aos poucos antes
 * de chegar ao texto, que fica sobre o grafite limpo. O contraste vem da própria
 * composição da luz, sem camada de desfoque atrás do texto.
 */
const SIDE_LIGHT =
  '[mask-image:linear-gradient(to_right,#000_0%,rgba(0,0,0,0.55)_14%,transparent_34%,transparent_66%,rgba(0,0,0,0.55)_86%,#000_100%)]'

/**
 * Vidro canelado da janela do hero, com a onda de luz dos dois lados. Sem
 * desfoque atrás do texto (o usuário pediu contraste orgânico, sem artifício);
 * em uma coluna, a luz só aparece na faixa do produto. No hero centralizado,
 * ver SIDE_LIGHT. Só a instância
 * visível cria o WebGL.
 */
export default function HeroGlass({centered = false, fadeBelow = false}: {centered?: boolean; fadeBelow?: boolean}) {
  const palette = 'field'
  return (
    // fadeBelow (janela alta, como a da home): a luz fica na primeira dobra e, dali
    // para baixo, quase some, para não disputar com o conteúdo que vem depois.
    <div
      aria-hidden
      className={`pointer-events-none absolute inset-0 -z-10 rounded-[inherit] ${
        fadeBelow
          ? '[mask-image:linear-gradient(to_bottom,#000_0px,#000_480px,rgba(0,0,0,0.16)_920px,rgba(0,0,0,0.1)_100%)]'
          : ''
      }`}
    >
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-0 hidden rounded-[inherit] xl:block ${centered ? SIDE_LIGHT : ''}`}
      >
        <FlutedGlass
          palette={palette}
          sides={{left: 1, right: 1}}
          mirror="horizontal"
          fluteWidth={22}
          strength={0.9}
          grain={0.04}
          animate
        />
      </div>
      <div
        aria-hidden
        className={`pointer-events-none absolute inset-0 rounded-[inherit] xl:hidden ${
          centered ? SIDE_LIGHT : '[mask-image:linear-gradient(to_bottom,transparent_40%,#000_62%,#000_80%,transparent_94%)]'
        }`}
      >
        <FlutedGlass
          palette={palette}
          sides={{left: 1, right: 1}}
          mirror="horizontal"
          fluteWidth={22}
          strength={0.9}
          grain={0.04}
        />
      </div>
    </div>
  )
}
