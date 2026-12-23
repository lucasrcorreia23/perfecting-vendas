/**
 * Paletas do vidro canelado. Cada uma segue a família de cor da página onde
 * aparece; o efeito nunca introduz cor nova.
 *
 * - dark: grafite com a luz vermelha da marca (rodapé, superfícies escuras)
 * - light / neutral: prata sobre branco e grafite (/roleplay)
 * - mist: o vermelho bem diluído sobre branco (hero do roleplay, blog)
 * - brand: o vermelho da marca cheio
 * - field: grafite + luz vermelha do app Perfecting Field (hero da home)
 */
export type FlutedPaletteName = 'dark' | 'light' | 'mist' | 'brand' | 'neutral' | 'field'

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
  // Superfícies escuras: o grafite do app com a luz vermelha da marca
  dark: {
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
  // Superfícies claras: prata neutra sobre branco, sem matiz
  light: {
    bg: '#ffffff',
    a: '#d6d6d6',
    b: '#f2f2f2',
    c: '#b4b4b4',
    css: {
      crest: 'rgba(255,255,255,0.85)',
      seam: 'rgba(0,0,0,0.06)',
      glow: 'rgba(180,180,180,0.28)',
      deep: 'rgba(120,120,120,0.12)',
    },
  },
  // Heros claros: a onda vermelha diluída sobre papel quente
  mist: {
    bg: '#ffffff',
    a: '#ffc4a3',
    b: '#fff0e8',
    c: '#ff9a66',
    css: {
      crest: 'rgba(255,255,255,0.8)',
      seam: 'rgba(217,58,31,0.05)',
      glow: 'rgba(255,128,37,0.18)',
      deep: 'rgba(217,58,31,0.08)',
    },
  },
  // O vermelho da marca cheio, com a onda de luz mais clara
  brand: {
    bg: '#d93a1f',
    a: '#ffb08a',
    b: '#c2410c',
    c: '#ffe2d1',
    css: {
      crest: 'rgba(255,255,255,0.12)',
      seam: 'rgba(0,0,0,0.18)',
      glow: 'rgba(255,176,138,0.45)',
      deep: 'rgba(194,65,12,0.5)',
    },
  },
  // Grafite neutro do app: luz branca e prata, sem cor
  neutral: {
    bg: '#1a1a1a',
    a: '#8c8c8c',
    b: '#4a4a4a',
    c: '#d6d6d6',
    css: {
      crest: 'rgba(255,255,255,0.06)',
      seam: 'rgba(0,0,0,0.45)',
      glow: 'rgba(255,255,255,0.14)',
      deep: 'rgba(74,74,74,0.38)',
    },
  },
  // Perfecting Field: grafite com a luz laranja do gradiente do app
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
