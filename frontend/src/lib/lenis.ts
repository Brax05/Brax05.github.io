import Lenis from 'lenis'
import { gsap, ScrollTrigger } from './gsap'

let instance: Lenis | null = null

/** Lenis sincronizado con el ticker de GSAP para que ScrollTrigger lea el mismo scroll. */
export function initLenis() {
  if (instance) return instance
  if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return null
  instance = new Lenis({ lerp: 0.13, wheelMultiplier: 1 })
  instance.on('scroll', ScrollTrigger.update)
  gsap.ticker.add((t) => instance?.raf(t * 1000))
  gsap.ticker.lagSmoothing(0)
  return instance
}

export const getLenis = () => instance

export function scrollToId(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  if (instance) instance.scrollTo(el, { duration: 1.6 })
  else el.scrollIntoView({ behavior: 'smooth' })
}

let jumping = false

/**
 * Volver al inicio sin recorrer todas las escenas pinneadas (lento y pesado):
 * una cortina roja cubre la pantalla, se salta a 0 al instante y la cortina se abre.
 */
export function jumpToTop() {
  const curtain = document.getElementById('jump-curtain')
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  const jump = () => {
    if (instance) instance.scrollTo(0, { immediate: true, force: true })
    else window.scrollTo(0, 0)
    ScrollTrigger.update()
  }
  if (!curtain || reduced) {
    jump()
    document.getElementById('top')?.focus({ preventScroll: true })
    return
  }
  if (jumping) return
  jumping = true
  instance?.stop()
  gsap
    .timeline({
      onComplete: () => {
        jumping = false
        instance?.start()
        document.getElementById('top')?.focus({ preventScroll: true })
      },
    })
    .set(curtain, { autoAlpha: 1, clipPath: 'inset(100% 0% 0% 0%)' })
    .to(curtain, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.45, ease: 'power3.in' })
    .call(jump)
    // pausa tras la cortina: deja que los scrubs del Hero vuelvan a su estado inicial
    .to(curtain, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.55, ease: 'power3.out' }, '+=0.5')
    .set(curtain, { autoAlpha: 0 })
}
