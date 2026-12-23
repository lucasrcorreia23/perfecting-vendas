'use client'

import {useCallback, useSyncExternalStore} from 'react'
import {siteFlags} from '@/config/site-flags'
import {MQ_MOTION_OK, MQ_SCROLL_STORY} from '@/lib/motion'

/**
 * matchMedia com useSyncExternalStore. O snapshot do servidor é sempre false,
 * então o HTML sai igual para todo mundo e o motion só entra depois da hidratação.
 */
export function useMediaQuery(query: string): boolean {
  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      const mq = window.matchMedia(query)
      mq.addEventListener('change', onStoreChange)
      return () => mq.removeEventListener('change', onStoreChange)
    },
    [query],
  )
  const getSnapshot = useCallback(() => window.matchMedia(query).matches, [query])
  return useSyncExternalStore(subscribe, getSnapshot, () => false)
}

/** Animações de entrada: qualquer largura, desde que o visitante não peça menos movimento. */
export function useMotionAllowed(): boolean {
  return useMediaQuery(MQ_MOTION_OK)
}

/** Pins e scrubs: desktop, sem redução de movimento e com a flag ligada. */
export function useScrollStoryEnabled(): boolean {
  const ok = useMediaQuery(MQ_SCROLL_STORY)
  return siteFlags.enableScrollStory && ok
}
