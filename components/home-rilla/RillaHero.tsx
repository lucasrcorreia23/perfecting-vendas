import Image from 'next/image'

import HeroGlass from '@/components/home/HeroGlass'
import PartnersBar from '@/components/home/PartnersBar'
import DemoCta from '@/components/produto/DemoCta'
import {rillaHero} from '@/content/home-rilla'

/** Linha do H1 na largura útil: Anton tem ~0,47em por letra em caixa alta. */
/** Corpo da linha para ela ocupar a largura útil (letra da Anton ~0,47em, espaço ~0,22em) */
function lineSize(text: string, maxRem: number) {
  const letters = text.replaceAll(' ', '').length
  const spaces = text.length - letters
  return `min(${maxRem}rem, calc((min(100vw, 80rem) - 2rem) / ${(letters * 0.47 + spaces * 0.22).toFixed(2)}))`
}

/**
 * Hero na estrutura de rilla.com: o H1 em duas linhas gigantes ("COACHING COM IA
 * PARA" / "VENDAS PRESENCIAIS") com uma faixa de fotos de atendimentos passando
 * entre elas, o subtítulo, o campo de e-mail colado no botão e a faixa de logos.
 *
 * O amarelo da Rilla vira a janela grafite com o vidro canelado e a luz laranja
 * da marca (a mesma do HeroWindow). A section segue com id="hero-section" e
 * data-nav-tone="dark": o header usa os dois para pintar o menu de branco e saber
 * onde o hero termina.
 */
export default function RillaHero() {
  const {titleTop, titleBottom, subtitleLines, photos} = rillaHero
  return (
    // De ponta a ponta, como o hero da Rilla: sem a margem branca nem os cantos da
    // janela (pedido do usuário, 25/11/2026). data-hero-bleed tira o recuo do
    // header que existe para a janela (globals.css).
    <section
      id="hero-section"
      data-nav-tone="dark"
      data-hero-bleed
      className="relative flex flex-col overflow-x-clip bg-night"
    >
      <div
        data-nav-surface="dark"
        data-nav-tint="brand"
        className="relative isolate flex min-h-svh flex-col overflow-hidden bg-night"
      >
        <HeroGlass centered fadeBelow />
        <div aria-hidden className="flute-ribs pointer-events-none absolute inset-0 -z-10" />
        {/* Abertura (como na Rilla): a tela começa preta e o véu some, revelando o vidro */}
        <div
          aria-hidden
          className="hero-intro-veil pointer-events-none absolute inset-0 z-[1] bg-[#0b0b0b]"
        />

        {/* Ocupa a tela toda e centraliza o conteúdo na altura: em celular alto não sobra vazio embaixo */}
        <div className="relative z-10 flex flex-1 flex-col items-center justify-center pt-[calc(var(--header-h)+1.5rem)] pb-8 text-center lg:pt-[calc(var(--header-h)+3rem)] lg:pb-12">
          <h1
            className="flex w-full flex-col items-center text-white"
            aria-label={`${titleTop} ${titleBottom}`}
          >
            <span
              aria-hidden
              className="giant-title hero-intro-title block px-4"
              style={{fontSize: lineSize(titleTop, 7)}}
            >
              {titleTop}
            </span>

            {/* Faixa de atendimentos entre as duas linhas, de borda a borda da janela */}
            <span
              aria-hidden
              className="hero-intro-strip my-3 block h-[112px] w-full sm:my-4 sm:h-[148px] lg:my-5 lg:h-[184px]"
            >
              <span className="marquee block w-full overflow-hidden">
                <span
                  className="marquee-track flex w-max"
                  style={{['--marquee-dur' as string]: '60s'}}
                >
                  {[0, 1].map((half) =>
                    photos.map((photo, i) => (
                      <span
                        key={`${half}-${photo.src}`}
                        className="relative mr-3 block aspect-[4/3] h-[112px] shrink-0 overflow-hidden rounded-[16px] sm:h-[148px] md:mr-4 lg:h-[184px] lg:rounded-[20px]"
                      >
                        <Image
                          src={photo.src}
                          alt=""
                          fill
                          sizes="(max-width: 640px) 150px, 250px"
                          quality={80}
                          priority={half === 0 && i < 3}
                          className="object-cover"
                        />
                      </span>
                    )),
                  )}
                </span>
              </span>
            </span>

            <span
              aria-hidden
              className="giant-title hero-intro-title block px-4"
              style={{fontSize: lineSize(titleBottom, 7)}}
            >
              {titleBottom}
            </span>
          </h1>

          <div className="container mt-6 flex flex-col items-center gap-6 lg:mt-8">
            <p
              style={{animationDelay: '1.55s'}}
              className="animate-fade-up text-[18px] leading-snug font-semibold text-balance text-white lg:text-[22px]"
            >
              {subtitleLines.map((line, i) => (
                <span key={i} className="block">
                  {line}
                </span>
              ))}
            </p>

            <div
              style={{animationDelay: '1.7s'}}
              className="animate-fade-up flex w-full flex-col justify-center gap-3 sm:w-auto sm:flex-row"
            >
              {/* Único CTA desta LP: agendar demonstração */}
              <DemoCta location="hero" page="home" className="btn btn-primary btn-lg w-full sm:w-auto sm:min-w-[220px]" />
            </div>

            {/* Sem a legenda "Empresas que acreditam...": os logos sobem para perto do campo (pedido de 25/11) */}
            <div className="w-full">
              <PartnersBar
                tone="dark"
                align="center"
                label={null}
                variant="marquee"
                delay="1.85s"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
