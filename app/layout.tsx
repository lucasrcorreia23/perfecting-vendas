import './globals.css'

import type {Metadata, Viewport} from 'next'
import {Anton, Manrope} from 'next/font/google'

import MetaPixel from '@/components/analytics/MetaPixel'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import WhatsAppModal from '@/components/layout/WhatsAppModal'
import SmoothScrollProvider from '@/components/providers/SmoothScrollProvider'
import {BRAND, PRODUCT_TAGLINE} from '@/lib/brand'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://perfecting.com.br'

const TITLE = `${BRAND} — ${PRODUCT_TAGLINE}`
const DESCRIPTION =
  'Acompanhe seu time mesmo a distância. O vendedor grava o atendimento presencial pelo celular e o gestor orienta com o trecho exato da conversa.'

const manrope = Manrope({
  variable: '--font-manrope',
  display: 'swap',
  subsets: ['latin', 'latin-ext'],
  weight: ['300', '400', '500', '600', '700', '800'],
})

// Anton (OFL) — display do H1 do hero: caixa alta, condensada e pesada.
const anton = Anton({
  variable: '--font-anton',
  display: 'swap',
  subsets: ['latin', 'latin-ext'],
  weight: '400',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: TITLE,
  description: DESCRIPTION,
  openGraph: {
    locale: 'pt_BR',
    type: 'website',
    siteName: BRAND,
    url: SITE_URL,
    title: TITLE,
    description: DESCRIPTION,
  },
}

export const viewport: Viewport = {
  themeColor: '#0C0B10',
}

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html lang="pt-BR" className={`${manrope.variable} ${anton.variable}`} suppressHydrationWarning>
      <body className="bg-parchment font-sans text-parchment-text antialiased">
        <MetaPixel />
        <Header />
        <SmoothScrollProvider>
          <main id="top">{children}</main>
          <Footer />
        </SmoothScrollProvider>
        <WhatsAppModal />
      </body>
    </html>
  )
}
