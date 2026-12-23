'use client'

import Image from 'next/image'
import {useState} from 'react'

import Stage3D from '@/components/fx/three3d/Stage3D'
import GiantTitle from '@/components/ui/GiantTitle'
import {rillaHowItWorks} from '@/content/home-rilla'

const OBJECT = {bubbles: 'obj-bubbles', phone: 'obj-phone', clipboard: 'obj-clipboard'} as const

/**
 * "How it works / 3 simple steps" da rilla.com: o título gigante, o selo e três
 * cartões. Como lá: o número no canto, o nome do passo grande no topo (entra
 * com a rolagem), o objeto 3D no meio (os balões com a onda, o celular gravando,
 * a prancheta com o roteiro) e a frase embaixo. No hover, uma foto do passo
 * toma o cartão e o texto fica branco; no celular, o toque mostra e esconde a
 * foto. O amarelo da Rilla vira o degradê do app no tom AA, com texto branco.
 */
export default function StepCards() {
  const {id, title, chip, steps} = rillaHowItWorks
  // Toque (celular): qual cartão está com a foto aberta
  const [tapped, setTapped] = useState<number | null>(null)

  return (
    <section id={id} className="scroll-mt-(--header-h) bg-parchment pt-16 pb-8 lg:pt-28 lg:pb-12">
      <div className="container flex flex-col items-center gap-8 lg:gap-12">
        <GiantTitle lines={[title]} className="text-parchment-text" maxRem={16} />
        <span className="rilla-chip">{chip}</span>

        <ol className="mt-6 grid w-full gap-4 lg:mt-12 lg:grid-cols-3 lg:gap-5">
          {steps.map((step, i) => {
            const open = tapped === i
            return (
              <li
                key={step.n}
                data-3d-hover
                data-open={open}
                onClick={() => setTapped(open ? null : i)}
                className="step-card group relative isolate flex aspect-[4/5] cursor-pointer flex-col justify-between overflow-hidden rounded-[24px] bg-blaze-aa p-6 text-white sm:aspect-[16/10] lg:aspect-[3/4] lg:p-7"
              >
                {/* Foto do passo: aparece no hover (ou no toque) por cima do objeto */}
                <div
                  aria-hidden
                  className="step-photo absolute inset-0 -z-[5] opacity-0 transition-opacity duration-500"
                >
                  <Image
                    src={step.photo}
                    alt=""
                    fill
                    sizes="(max-width: 768px) 100vw, 400px"
                    quality={75}
                    className="object-cover"
                  />
                  <div className="absolute inset-0 bg-[linear-gradient(to_bottom,rgba(0,0,0,0.45),transparent_35%,transparent_55%,rgba(0,0,0,0.65))]" />
                </div>
                <Stage3D
                  kind={OBJECT[step.object]}
                  className="step-object absolute inset-x-0 top-[12%] bottom-[22%] -z-10 transition-opacity duration-500"
                />

                <div className="flex items-start justify-between gap-4">
                  <h3 className="step-title text-[34px] leading-none font-bold tracking-[-0.03em] lg:text-[40px]">
                    {step.title}
                  </h3>
                  <span className="text-[15px] font-semibold">{step.n}</span>
                </div>
                <p className="max-w-[22ch] text-[22px] leading-[1.1] font-bold tracking-[-0.02em] text-balance lg:text-[24px]">
                  {step.body}
                </p>
                <span className="sr-only">{step.photoAlt}</span>
              </li>
            )
          })}
        </ol>
      </div>
    </section>
  )
}
