'use client'

import {useState} from 'react'
import SectionLabel from '@/components/ui/SectionLabel'
import Reveal from '@/components/anim/Reveal'
import CtaButton from '@/components/ui/CtaButton'

const faqs = [
  {
    q: 'O que é gravado e quem controla a gravação?',
    a: 'Só o atendimento. O vendedor inicia e encerra a gravação no próprio celular, e nada roda em segundo plano. A gravação fica ligada ao atendimento, ao vendedor e à unidade, para o feedback dele e do gestor.',
  },
  {
    q: 'O cliente precisa saber que está sendo gravado?',
    a: 'Sim. Transparência com o cliente é princípio da Perfecting. A implantação inclui a orientação de aviso e consentimento no ponto de venda ou no início da conversa, definida com o jurídico da sua empresa.',
  },
  {
    q: 'Isso não vira vigilância do time?',
    a: 'O app é feito para desenvolver. O vendedor inicia e encerra a gravação, o feedback vai para ele e para o gestor, e o objetivo é orientar, nunca punir. Uma conversa difícil não define o profissional.',
  },
  {
    q: 'Preciso de algum equipamento?',
    a: 'Não. Só o celular do vendedor, com o app da Perfecting. Hoje o app está disponível para Android.',
  },
  {
    q: 'Como o vendedor recebe o feedback?',
    a: 'Logo depois do atendimento, no próprio app: o roteiro cumprido item por item, o tempo de fala e o trecho em que a venda travou. O gestor vê o mesmo resultado no painel do time e completa com a orientação dele.',
  },
  {
    q: 'Serve para visita e reunião, ou só para loja?',
    a: 'Serve para qualquer conversa comercial presencial: balcão de loja, visita externa e reunião na sala do cliente. Os critérios são os do roteiro da sua operação.',
  },
  {
    q: 'Preciso gravar todas as visitas?',
    a: 'Não. O app analisa as conversas elegíveis que o time grava, sempre com aviso ao cliente. O gestor acompanha muito mais negociações do que consegue presencialmente, sem deixar de ir a campo quando quiser.',
  },
  {
    q: 'Como começar?',
    a: 'Agende uma demonstração. A gente entende a sua operação, monta o roteiro com você e mostra o app funcionando no seu time.',
  },
]

export default function FaqSection() {
  const [openIndex, setOpenIndex] = useState(0)

  return (
    <section id="faq" className="scroll-mt-20 bg-parchment py-14 lg:py-20">
      <div className="container">
        <div className="mx-auto max-w-[720px]">
          <div className="mb-8 text-center lg:mb-10">
            <SectionLabel>FAQ</SectionLabel>
            <h2 className="mt-4 text-display-sm text-parchment-text">Perguntas frequentes</h2>
          </div>

          <Reveal as="ul" stagger className="flex flex-col gap-3">
            {faqs.map((faq, idx) => {
              const isOpen = openIndex === idx
              return (
                <li
                  key={idx}
                  className="overflow-hidden rounded-xl border border-black/8 bg-white"
                >
                  <button
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="flex w-full cursor-pointer items-center justify-between gap-4 px-6 py-5 text-left"
                    aria-expanded={isOpen}
                  >
                    <span className="text-[15px] font-semibold leading-snug text-parchment-text">
                      {faq.q}
                    </span>
                    <span className="shrink-0 text-xl font-light leading-none text-primary" aria-hidden>
                      {isOpen ? '−' : '+'}
                    </span>
                  </button>
                  <div
                    className="overflow-hidden transition-all duration-300 ease-in-out"
                    style={{maxHeight: isOpen ? '420px' : '0px'}}
                  >
                    <p className="px-6 pb-6 text-[14px] font-light leading-relaxed text-parchment-text/60">
                      {faq.a}
                    </p>
                  </div>
                </li>
              )
            })}
          </Reveal>

          <div className="mt-10 flex justify-center">
            <CtaButton />
          </div>
        </div>
      </div>
    </section>
  )
}
