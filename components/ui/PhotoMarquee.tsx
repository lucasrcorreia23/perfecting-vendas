import Image from 'next/image'

const ARIA_LABEL =
  'Fotos de atendimentos presenciais: farmácia, ótica, eletricista, loja de roupas, encanador, salão, bar, oficina, técnico de ar-condicionado e instalador de energia solar'

/** Créditos em public/images/campo/CREDITOS.md */
const PHOTOS = [
  '/images/campo/hero/01-farmacia.jpg',
  '/images/campo/hero/02-otica.jpg',
  '/images/campo/hero/03-eletricista.jpg',
  '/images/campo/hero/04-loja-roupas.jpg',
  '/images/campo/hero/05-encanador.jpg',
  '/images/campo/hero/06-salao.jpg',
  '/images/campo/hero/07-bar.jpg',
  '/images/campo/hero/08-oficina.jpg',
  '/images/campo/hero/09-ar-condicionado.jpg',
  '/images/campo/hero/10-energia-solar.jpg',
]

/**
 * Faixa de fotos de atendimento presencial correndo em loop sob o hero.
 *
 * Sem JavaScript: a animação é CSS e a emenda some porque a trilha leva as
 * fotos duas vezes e anda exatamente -50%, um período inteiro. O conjunto é
 * uma imagem só para o leitor de tela (`role="img"` + rótulo).
 *
 * As imagens não são `lazy`: elas nascem fora da viewport na horizontal e
 * entrariam brancas no meio do loop. A segunda cópia repete o mesmo `src`,
 * então sai do cache sem custo de rede.
 */
export default function PhotoMarquee({className = ''}: {className?: string}) {
  return (
    <div
      role="img"
      aria-label={ARIA_LABEL}
      className={`campo-marquee relative w-full overflow-hidden ${className}`}
    >
      {/*
        O respiro é margem de cada item, não `gap` do flex: com `gap`, 20 fotos
        deixam 19 intervalos e -50% cai meio intervalo antes do lugar certo, um
        tranco a cada volta. Com margem em todas, metade da trilha é um período.
      */}
      <div className="campo-marquee-track flex w-max">
        {[...PHOTOS, ...PHOTOS].map((src, i) => (
          <div
            key={i}
            aria-hidden={i >= PHOTOS.length}
            className="relative isolate mr-3 h-[180px] shrink-0 overflow-hidden rounded-frame border border-white/10 sm:h-[220px] lg:mr-4 lg:h-[280px]"
            style={{aspectRatio: '4 / 3'}}
          >
            <Image
              src={src}
              alt=""
              fill
              sizes="(max-width: 640px) 240px, (max-width: 1024px) 294px, 374px"
              quality={75}
              priority={i < 3}
              loading="eager"
              fetchPriority={i < 3 ? 'high' : 'low'}
              className="object-cover"
            />
          </div>
        ))}
      </div>
    </div>
  )
}
