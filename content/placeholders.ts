/**
 * Conta o que ainda é exemplo nas duas versões espelhadas da Rilla (home e
 * /lab/home-2). O next.config.ts usa isto para o build de produção falhar
 * enquanto houver número ou fala de exemplo: sem SITE_NOINDEX, nada disso pode
 * ir para perfecting.com.br.
 *
 * Imports relativos de propósito: o next.config.ts lê este arquivo antes do
 * alias "@/" existir.
 */
import {legacyFeatures, legacyResults, legacyStats} from './home-legacy'
import {rillaFaq, rillaHero} from './home-rilla'

type Flagged = {placeholder?: boolean}

const flagged: Flagged[] = [
  rillaHero,
  rillaFaq,
  ...legacyResults.items,
  ...legacyFeatures,
  legacyStats,
]

export const PLACEHOLDER_COUNT = flagged.filter((item) => item.placeholder).length

/** Verdadeiro enquanto qualquer bloco das duas versões ainda for exemplo */
export const HAS_PLACEHOLDERS = PLACEHOLDER_COUNT > 0
