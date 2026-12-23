import type {Metadata} from 'next'
import dynamic from 'next/dynamic'

import RillaHero from '@/components/home-rilla/RillaHero'
import StepCards from '@/components/home-rilla/StepCards'
import MotionRoot from '@/components/produto/motion/MotionRoot'
import {GiantTitlesMotion} from '@/components/produto/motion/lazy'
import FaqTitle from '@/components/ui/FaqTitle'
import GiantTitle from '@/components/ui/GiantTitle'
import {rillaFaq, rillaIndustries, rillaMeta} from '@/content/home-rilla'
import {HAS_PLACEHOLDERS} from '@/content/placeholders'

export const metadata: Metadata = {
  title: {absolute: rillaMeta.title},
  description: rillaMeta.description,
  alternates: {canonical: '/'},
}

const ManagerBento = dynamic(() => import('@/components/home-rilla/ManagerBento'))
const SuperpowerCards = dynamic(() => import('@/components/home-rilla/SuperpowerCards'))
const AudienceCarousel = dynamic(() => import('@/components/home/AudienceCarousel'))
const FaqSection = dynamic(() => import('@/components/home/FaqSection'))

/**
 * Home na estrutura e na copy de rilla.com, traduzidas ao pé da letra (pedido do
 * usuário em 25/11/2026). Ordem da Rilla: hero com a faixa de fotos entre as
 * linhas do título, como funciona em 3 passos, a tela do gestor e o CRM (oriente /
 * venda mais, no lugar dos depoimentos), superpoderes (aqui, joias), feito para todo time de vendas presencial,
 * FAQ e o fecho no rodapé ("Vendas é esporte...", footer-copy.ts).
 *
 * A home anterior (estrutura do Coaching de campo, 24/11) ficou no repositório:
 * content/home.ts e components/home/*. Copy desta versão em content/home-rilla.ts.
 */
export default function HomePage() {
  return (
    <main className="flex flex-col">
      <MotionRoot />
      <GiantTitlesMotion />
      <RillaHero />
      <StepCards />
      <ManagerBento />
      <SuperpowerCards />
      <AudienceCarousel
        id={rillaIndustries.id}
        segments={rillaIndustries.segments}
        showBody={false}
        className="bg-parchment-mid"
        heading={
          <div className="flex flex-col items-center gap-8 lg:gap-12">
            <span className="rilla-chip">{rillaIndustries.chip}</span>
            <GiantTitle lines={rillaIndustries.titleLines} className="text-parchment-text" maxRem={16} />
          </div>
        }
      />
      <FaqSection
        title={rillaFaq.title}
        items={rillaFaq.items}
        page="home"
        layout="centered"
        variant="cards"
        className="bg-parchment-mid"
        heading={<FaqTitle title={rillaFaq.title} />}
        // Sem schema FAQPage enquanto as respostas tiverem número de exemplo
        jsonLd={!HAS_PLACEHOLDERS}
      />
    </main>
  )
}
