import Logo from '@/components/ui/Logo'
import {BRAND, PRODUCT_TAGLINE} from '@/lib/brand'
import {buildWhatsAppUrl} from '@/lib/whatsapp'

export default function Footer() {
  const year = new Date().getFullYear()
  return (
    <footer className="relative mt-6 overflow-hidden rounded-t-2xl bg-night">
      <div className="container flex flex-col gap-8 py-12 md:py-14">
        <div className="flex flex-col items-start justify-between gap-6 md:flex-row md:items-center">
          <div>
            <Logo tone="light" className="h-8" />
            <p className="mt-2 max-w-sm text-sm text-white/70">{PRODUCT_TAGLINE}.</p>
          </div>
          <a
            href={buildWhatsAppUrl()}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-11 items-center justify-center rounded-lg border border-white/15 bg-white px-6 text-sm font-semibold text-parchment-text transition-colors hover:bg-white/90"
          >
            Falar no WhatsApp
          </a>
        </div>

        <div className="flex flex-col items-start justify-between gap-3 border-t border-white/10 pt-6 text-sm text-white/60 md:flex-row md:items-center">
          <span>© {year} {BRAND}. Todos os direitos reservados.</span>
          <span>Feito para times que vendem cara a cara.</span>
        </div>
      </div>
    </footer>
  )
}
