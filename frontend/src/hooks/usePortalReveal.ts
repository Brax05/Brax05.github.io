import type { RefObject } from 'react'
import { gsap, MEDIA, useGSAP, type MediaConditions } from '../lib/gsap'

type Options = {
  /** Radio inicial/final del círculo en % (referencia CSS de circle()). */
  from?: number
  to?: number
  /** Centro del círculo, p. ej. '50% 56%'. */
  at?: string
  /** Duración del pin en scroll. */
  end?: string
  /** Fracción del timeline que ocupa el crecimiento del círculo (el resto queda para extend). */
  span?: number
  /** Para añadir tweens al mismo timeline (sincronizados con el scroll). */
  extend?: (tl: gsap.core.Timeline, conditions: MediaConditions) => void
}

/**
 * Portal circular (transición 02): clip-path circle() crece de 18% a 150% sincronizado
 * con el scroll (scrub + pin). La escena siguiente se ve dentro del círculo.
 * Con reduced-motion se sustituye por un fade simple sin pin.
 */
export function usePortalReveal(
  sectionRef: RefObject<HTMLElement | null>,
  layerRef: RefObject<HTMLElement | null>,
  { from = 18, to = 150, at = '50% 50%', end = '+=200%', span = 0.6, extend }: Options = {},
) {
  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(MEDIA, (ctx) => {
        const c = ctx.conditions as MediaConditions
        const layer = layerRef.current
        if (!layer || !sectionRef.current) return
        gsap.set(layer, { clipPath: `circle(${from}% at ${at})` })
        if (!c.full) {
          // móvil / reduced: sin pin, el portal queda en su estado inicial
          if (c.mobile) extend?.(gsap.timeline(), c)
          return
        }
        const tl = gsap.timeline({
          defaults: { ease: 'none' },
          scrollTrigger: { trigger: sectionRef.current, start: 'top top', end, scrub: 0.4, pin: true, anticipatePin: 1 },
        })
        tl.to(layer, { clipPath: `circle(${to}% at ${at})`, duration: span, ease: 'power2.in' }, 0)
        tl.set({}, {}, 1) // fija la duración total en 1 para que extend use fracciones
        extend?.(tl, c)
      })
      return () => mm.revert()
    },
    { scope: sectionRef },
  )
}
