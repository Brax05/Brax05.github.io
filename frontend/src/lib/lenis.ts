import Lenis from 'lenis'
import { gsap, ScrollTrigger } from './gsap'
import { lessMotion } from './simple'

let instance: Lenis | null = null

/** Lenis sincronizado con el ticker de GSAP para que ScrollTrigger lea el mismo scroll. */
export function initLenis() {
  if (instance) return instance
  if (lessMotion()) return null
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

/** Posición de scroll donde empieza una sección (si está pinneada, el inicio de su pin-spacer). */
function sectionTop(id: string) {
  if (id === 'top') return 0
  const el = document.getElementById(id)
  if (!el) return null
  const spacer = el.parentElement?.classList.contains('pin-spacer') ? el.parentElement : null
  const box = spacer ?? el
  let y = box.getBoundingClientRect().top + window.scrollY
  // en escenas pinneadas, entrar ya avanzado donde la escena "se lee" (p. ej. QA tras el corte)
  if (spacer && PIN_ENTRY[id]) y += PIN_ENTRY[id] * (spacer.offsetHeight - window.innerHeight)
  return Math.max(0, Math.round(y))
}

/** Fracción del pin en la que aterriza un salto (0 = inicio). */
const PIN_ENTRY: Record<string, number> = { qa: 0.5 }

function focusSection(id: string) {
  const el = document.getElementById(id)
  if (!el) return
  if (!el.hasAttribute('tabindex')) el.setAttribute('tabindex', '-1')
  el.focus({ preventScroll: true })
}

/**
 * Ir a una sección sin recorrer todas las escenas pinneadas (lento y pesado):
 * una cortina roja cubre la pantalla, se salta al instante y la cortina se abre.
 */
export function jumpTo(id: string) {
  const y = sectionTop(id)
  if (y === null) return
  const curtain = document.getElementById('jump-curtain')
  const reduced = lessMotion()
  const jump = () => {
    // recalcular por si algo cambió de alto mientras bajaba la cortina
    const target = sectionTop(id) ?? y
    if (instance) instance.scrollTo(target, { immediate: true, force: true })
    else window.scrollTo(0, target)
    ScrollTrigger.update()
  }
  if (!curtain || reduced) {
    jump()
    focusSection(id)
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
        focusSection(id)
      },
    })
    .set(curtain, { autoAlpha: 1, clipPath: 'inset(100% 0% 0% 0%)' })
    .to(curtain, { clipPath: 'inset(0% 0% 0% 0%)', duration: 0.45, ease: 'power3.in' })
    .call(jump)
    // pausa tras la cortina: deja que los scrubs lleguen a su estado en la nueva posición
    .to(curtain, { clipPath: 'inset(0% 0% 100% 0%)', duration: 0.55, ease: 'power3.out' }, '+=0.5')
    .set(curtain, { autoAlpha: 0 })
}

export const jumpToTop = () => jumpTo('top')
