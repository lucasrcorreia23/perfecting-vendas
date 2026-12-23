'use client'

import {usePathname} from 'next/navigation'

import FlutedGlass from '@/components/fx/FlutedGlass'
import type {FlutedPaletteName} from '@/components/fx/palettes'

/** Só o coaching de campo leva o tema da página ao rodapé; as demais usam o azul-noite da home. */
function paletteFor(pathname: string | null): FlutedPaletteName {
  if (pathname?.startsWith('/coaching-de-campo')) return 'field'
  return 'dark'
}

/**
 * Vidro canelado do rodapé. O rodapé é renderizado no layout raiz, fora da
 * página, então a paleta sai do pathname para acompanhar o tema de cada rota.
 */
export default function FooterGlass() {
  const palette = paletteFor(usePathname())
  return (
    <FlutedGlass
      key={palette}
      palette={palette}
      sides={{left: 0.18, right: 1}}
      mirror="horizontal"
      fluteWidth={24}
      strength={0.8}
      grain={0.05}
      className="-z-10"
    />
  )
}
