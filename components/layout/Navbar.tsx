import Link from 'next/link'
import NavbarWrapper from './NavbarWrapper'
import Logo from '@/components/ui/Logo'
import DemoCta from '@/components/produto/DemoCta'

/** Navbar desta LP: logo e um único CTA ("Agendar demonstração"). Sem menu nem "Entrar". */
export default function Navbar({transparent}: {transparent?: boolean}) {
  return (
    <NavbarWrapper transparent={transparent}>
      <div className="container relative h-full flex items-center">
        <Link
          href="/"
          aria-label="Perfecting"
          className="relative z-20 shrink-0 text-(--nav-logo) transition-colors duration-300"
        >
          <Logo className="h-6 w-auto sm:h-7" />
        </Link>

        <div className="relative z-20 ml-auto flex shrink-0 items-center">
          <DemoCta location="header" page="home" className="btn btn-primary btn-sm shrink-0 pointer-events-auto" />
        </div>
      </div>
    </NavbarWrapper>
  )
}
