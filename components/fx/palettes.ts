/**
 * Paletas do vidro canelado. Aqui só a `field`: grafite + laranja do app
 * Perfecting Field, a mesma do hero de /coaching-de-campo no site.
 */
export type FlutedPaletteName = 'field'

export type FlutedPalette = {
  /** fundo quase chapado */
  bg: string
  /** focos de luz, do mais claro ao mais profundo */
  a: string
  b: string
  c: string
  /** parâmetros do fallback em CSS */
  css: {crest: string; seam: string; glow: string; deep: string}
}

export const FLUTED_PALETTES: Record<FlutedPaletteName, FlutedPalette> = {
  field: {
    bg: '#1f1f1f',
    a: '#ff8025',
    b: '#e8432a',
    c: '#ffb08a',
    css: {
      crest: 'rgba(255,255,255,0.06)',
      seam: 'rgba(0,0,0,0.45)',
      glow: 'rgba(255,128,37,0.35)',
      deep: 'rgba(232,67,42,0.30)',
    },
  },
}
