import {BRAND} from '@/lib/brand'

interface LogoProps {
  /** Mantido por compatibilidade: os dois tons renderizam o mesmo arquivo. */
  tone?: 'brand' | 'light'
  /** Controla a altura (ex.: "h-8"). A largura acompanha a proporção. */
  className?: string
}

/**
 * Logotipo da página, usado no Header e no Footer.
 * O SVG tem o ícone laranja e o wordmark BRANCO: só funciona sobre fundo escuro.
 */
export default function Logo({className = ''}: LogoProps) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src="/brand/logon.svg"
      alt={BRAND}
      width={541}
      height={112}
      decoding="async"
      className={`block w-auto ${className || 'h-7'}`}
    />
  )
}
