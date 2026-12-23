import './globals.css'

import type {Metadata, Viewport} from 'next'
import localFont from 'next/font/local'

import MetaPixel from '@/components/analytics/MetaPixel'
import Navbar from '@/components/layout/Navbar'
import Footer from '@/components/layout/Footer'
import SmoothScroll from '@/components/layout/SmoothScroll'
import WhatsAppModal from '@/components/layout/WhatsAppModal'
import {rillaMeta} from '@/content/home-rilla'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://perfecting.com.br'

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  icons: {
    icon: [{url: '/brand/favicon.svg', type: 'image/svg+xml'}],
    shortcut: '/brand/favicon.svg',
  },
  title: rillaMeta.title,
  description: rillaMeta.description,
  openGraph: {
    locale: 'pt_BR',
    type: 'website',
    siteName: 'Perfecting',
    url: SITE_URL,
    title: rillaMeta.title,
    description: rillaMeta.description,
  },
}

export const viewport: Viewport = {
  themeColor: '#0C0B10',
}

// Inter 4.1 variável (OFL) — corpo, UI e títulos correntes. Arquivo próprio:
// subset latin + setas, opsz fixo em 14 e unitsPerEm 2048 → 2202 (escala 0,93),
// para as minúsculas ocuparem a mesma largura da ABC Diatype em que as quebras e
// max-widths do site foram calibradas. O fallback do next/font lê o arquivo, então
// sai com as métricas já escaladas.
const inter = localFont({
  src: '../public/fonts/inter/InterVariable-latin.woff2',
  weight: '100 900',
  variable: '--font-inter',
  display: 'swap',
})

// Anton (OFL) — display: H1 e H2 de marketing em caixa alta, condensada e pesada.
// Fontes locais só em woff2 com subset latin (gerado com pyftsubset).
const anton = localFont({
  src: '../public/fonts/anton/Anton-Regular.woff2',
  weight: '400',
  variable: '--font-anton',
  display: 'swap',
})

// Archivo variável (OFL) — rótulos pequenos em caixa alta com largura estendida
const archivo = localFont({
  src: '../public/fonts/archivo/Archivo-Variable.woff2',
  weight: '100 900',
  variable: '--font-archivo',
  display: 'swap',
  preload: false,
  declarations: [{prop: 'font-stretch', value: '62% 125%'}],
})

export default function RootLayout({children}: {children: React.ReactNode}) {
  return (
    <html
      lang="pt-BR"
      className={`${inter.variable} ${anton.variable} ${archivo.variable}`}
      suppressHydrationWarning
    >
      <body className="font-sans font-normal bg-parchment text-parchment-text antialiased">
        <MetaPixel />
        <SmoothScroll />
        {/* transparent=true: a navbar começa transparente sobre o hero escuro */}
        <Navbar transparent />
        {children}
        <Footer />
        <WhatsAppModal />
      </body>
    </html>
  )
}
