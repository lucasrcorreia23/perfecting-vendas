import GiantTitle from '@/components/ui/GiantTitle'

/**
 * Título do FAQ das páginas (home, /roleplay, /coaching-de-campo): o mesmo
 * título gigante das seções, mas numa linha só e com teto baixo, para o FAQ
 * pesar menos que as seções de produto (pedido de 26/11/2026). Mudar aqui muda
 * nas três páginas.
 */
export default function FaqTitle({title = 'Perguntas frequentes'}: {title?: string}) {
  return <GiantTitle lines={[title]} className="mb-10 text-parchment-text lg:mb-12" maxRem={6} />
}
