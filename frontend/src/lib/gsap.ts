import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger, useGSAP)

/** Condiciones para gsap.matchMedia: cada escena decide su versión completa, móvil o reducida. */
export const MEDIA = {
  full: '(min-width: 768px) and (prefers-reduced-motion: no-preference)',
  mobile: '(max-width: 767px) and (prefers-reduced-motion: no-preference)',
  reduced: '(prefers-reduced-motion: reduce)',
} as const

export type MediaConditions = { full: boolean; mobile: boolean; reduced: boolean }

export { gsap, ScrollTrigger, useGSAP }
