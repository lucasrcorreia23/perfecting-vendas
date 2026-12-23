'use client'

import {useEffect} from 'react'

/**
 * O logotipo do rodapé reage ao cursor: as letras perto do ponteiro sobem e são
 * preenchidas com o degradê do botão principal, cheio na letra sob o cursor. Só com mouse e sem redução de
 * movimento. O efeito vive em variáveis CSS nos invólucros das letras
 * ([data-footer-key]); a entrada das letras continua sendo do FooterMotion.
 */
export default function FooterWordmarkHover() {
  useEffect(() => {
    const wordmark = document.querySelector<HTMLElement>('[data-footer-wordmark]')
    if (!wordmark) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    const keys = Array.from(wordmark.querySelectorAll<HTMLElement>('[data-footer-key]'))

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return
      for (const key of keys) {
        const r = key.getBoundingClientRect()
        const d = (e.clientX - (r.left + r.width / 2)) / (wordmark.offsetWidth * 0.12)
        key.style.setProperty('--lift', Math.exp(-d * d).toFixed(3))
      }
    }
    const onLeave = () => keys.forEach((key) => key.style.setProperty('--lift', '0'))

    wordmark.addEventListener('pointermove', onMove)
    wordmark.addEventListener('pointerleave', onLeave)
    return () => {
      wordmark.removeEventListener('pointermove', onMove)
      wordmark.removeEventListener('pointerleave', onLeave)
    }
  }, [])
  return null
}
