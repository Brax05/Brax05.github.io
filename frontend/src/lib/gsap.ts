import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { SIMPLE } from './simple'

gsap.registerPlugin(ScrollTrigger, useGSAP)

/**
 * Condiciones para gsap.matchMedia: cada escena decide su versión completa, móvil o reducida.
 * En vista simple siempre gana "reduced" ('all' siempre coincide, 'not all' nunca).
 */
export const MEDIA = SIMPLE
  ? ({ full: 'not all', mobile: 'not all', reduced: 'all' } as const)
  : ({
      full: '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
      mobile: '(max-width: 767px) and (prefers-reduced-motion: no-preference)',
      reduced: '(prefers-reduced-motion: reduce)',
    } as const)

export type MediaConditions = { full: boolean; mobile: boolean; reduced: boolean }

export { gsap, ScrollTrigger, useGSAP }
