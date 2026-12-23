import DemoCta from '@/components/produto/DemoCta'

/** Botão de fechamento do rodapé: só "Agendar demonstração". */
export default function FooterCta({demoLabel}: {demoLabel: string}) {
  return (
    <div className="flex w-full flex-col gap-3 sm:w-auto sm:flex-row">
      <DemoCta location="footer" page="home" className="btn btn-primary btn-lg">
        {demoLabel}
      </DemoCta>
    </div>
  )
}
