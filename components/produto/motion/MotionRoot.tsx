'use client'

import {useMotionAllowed} from '@/lib/use-media-query'
import {MotionRuntime} from './lazy'

/** Carrega a camada de motion só quando o visitante não pediu menos movimento. */
export default function MotionRoot() {
  const allowed = useMotionAllowed()
  return allowed ? <MotionRuntime /> : null
}
