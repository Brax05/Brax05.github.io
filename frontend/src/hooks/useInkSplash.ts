import { useCallback, type RefObject } from 'react'
import { gsap } from '../lib/gsap'
import { blobPath, range, rng } from '../lib/random'

const NS = 'http://www.w3.org/2000/svg'

export type SplashOptions = {
  /** Radio de la mancha principal en px. */
  radius?: number
  color?: string
  /** Color del borde/sombra bajo la mancha. */
  shade?: string
  drops?: number
  seed?: number
  duration?: number
  /** Si es true la mancha se queda en el DOM (llamar a remove() después). */
  keep?: boolean
}

export type Splash = { done: Promise<void>; remove: () => void; svg: SVGSVGElement }

/**
 * Salpicadura de tinta (transición 01): mancha que escala desde el punto de click
 * (0 → 1, power4.out) + gotas satélite con delay aleatorio. Los bordes orgánicos
 * vienen del filtro #ink-edge (feTurbulence + feDisplacementMap).
 */
export function useInkSplash(containerRef: RefObject<HTMLElement | null>) {
  return useCallback(
    (x: number, y: number, opts: SplashOptions = {}): Splash | null => {
      const host = containerRef.current
      if (!host) return null
      const {
        radius = 220,
        color = '#E10600',
        shade = '#5c0200',
        drops = 16,
        seed = Math.floor(Math.random() * 1e6),
        duration = 0.6,
        keep = false,
      } = opts
      const rand = rng(seed)
      const box = host.getBoundingClientRect()
      const cx = x - box.left
      const cy = y - box.top

      const svg = document.createElementNS(NS, 'svg')
      svg.setAttribute('width', String(box.width))
      svg.setAttribute('height', String(box.height))
      svg.setAttribute('aria-hidden', 'true')
      svg.style.cssText = 'position:absolute;inset:0;pointer-events:none;overflow:visible'
      const g = document.createElementNS(NS, 'g')
      g.setAttribute('filter', 'url(#ink-edge)')
      svg.appendChild(g)

      const mk = (d: string, fill: string) => {
        const p = document.createElementNS(NS, 'path')
        p.setAttribute('d', d)
        p.setAttribute('fill', fill)
        g.appendChild(p)
        return p
      }
      const under = mk(blobPath(cx, cy, radius * 1.05, seed + 1), shade)
      const main = mk(blobPath(cx, cy, radius, seed), color)

      const satellites: { el: SVGElement; x: number; y: number }[] = []
      for (let i = 0; i < drops; i++) {
        const a = range(rand, 0, Math.PI * 2)
        const dist = radius * range(rand, 1.05, 2.1)
        const r = radius * range(rand, 0.025, 0.11)
        const sx = cx + Math.cos(a) * dist
        const sy = cy + Math.sin(a) * dist
        const e = document.createElementNS(NS, 'ellipse')
        // gotas alargadas en la dirección del impacto
        e.setAttribute('cx', String(sx))
        e.setAttribute('cy', String(sy))
        e.setAttribute('rx', String(r * range(rand, 1, 2.4)))
        e.setAttribute('ry', String(r))
        e.setAttribute('transform', `rotate(${(a * 180) / Math.PI} ${sx} ${sy})`)
        e.setAttribute('fill', rand() > 0.85 ? shade : color)
        g.appendChild(e)
        satellites.push({ el: e, x: sx, y: sy })
      }
      host.appendChild(svg)

      let resolve!: () => void
      const done = new Promise<void>((r) => (resolve = r))
      const tl = gsap.timeline({
        onComplete: () => {
          if (!keep) svg.remove()
          resolve()
        },
      })
      tl.fromTo([under, main], { scale: 0 }, { scale: 1, duration, ease: 'power4.out', svgOrigin: `${cx} ${cy}`, stagger: 0.03 })
      satellites.forEach(({ el, x: sx, y: sy }) => {
        tl.fromTo(
          el,
          { scale: 0 },
          { scale: 1, duration: duration * 0.5, ease: 'back.out(2)', svgOrigin: `${sx} ${sy}` },
          range(rand, 0.04, duration * 0.6),
        )
      })
      if (!keep) tl.to(svg, { opacity: 0, duration: 0.5 }, '+=0.3')

      return { done, svg, remove: () => svg.remove() }
    },
    [containerRef],
  )
}
