'use client'

import dynamic from 'next/dynamic'

/**
 * Todo o código de motion entra por aqui, com `ssr: false`. Os componentes
 * renderizam null e animam markup que já veio no HTML do servidor, então não há
 * risco de divergência de hidratação e o chunk do GSAP fica fora do carregamento
 * inicial.
 */
export const MotionRuntime = dynamic(() => import('./MotionRuntime'), {ssr: false})
export const ManagerMotion = dynamic(() => import('./sections/ManagerMotion'), {ssr: false})
export const GiantTitlesMotion = dynamic(() => import('./sections/GiantTitlesMotion'), {ssr: false})
