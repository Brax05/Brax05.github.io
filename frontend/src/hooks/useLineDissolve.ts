import { useCallback, useEffect, useRef, type RefObject } from 'react'
import { rng } from '../lib/random'

export type DrawSource = (ctx: CanvasRenderingContext2D, w: number, h: number) => void

type Options = {
  /** Pinta la imagen que se va a disolver (se cachea en un canvas fuera de pantalla). */
  draw: DrawSource
  /** Ancho de cada franja en px CSS (2–4). */
  stripWidth?: number
  seed?: number
}

type Strip = { start: number; speed: number; gap: number }

/**
 * Disolución por líneas (transición 03): la imagen se corta en franjas verticales;
 * cada franja cae en Y con ruido y se desvanece, como tinta que se escurre.
 * Es imperativo: setProgress(0..1) desde un ScrollTrigger con scrub → reversible.
 */
export function useLineDissolve(canvasRef: RefObject<HTMLCanvasElement | null>, { draw, stripWidth = 3, seed = 7 }: Options) {
  const state = useRef({
    src: null as HTMLCanvasElement | null,
    strips: [] as Strip[],
    w: 0,
    h: 0,
    dpr: 1,
    progress: 0,
    dirty: true,
    raf: 0,
  })
  const drawRef = useRef(draw)
  drawRef.current = draw

  const render = useCallback(() => {
    const s = state.current
    s.raf = 0
    const canvas = canvasRef.current
    if (!canvas || !s.src) return
    const ctx = canvas.getContext('2d')!
    const { h, dpr, progress: p } = s
    ctx.setTransform(1, 0, 0, 1, 0, 0)
    ctx.clearRect(0, 0, canvas.width, canvas.height)
    if (p <= 0) {
      ctx.drawImage(s.src, 0, 0)
      return
    }
    if (p >= 1) return
    const sw = stripWidth * dpr
    s.strips.forEach((st, i) => {
      // cada franja arranca en su propio momento y cae a su propia velocidad
      const local = Math.min(1, Math.max(0, (p - st.start * 0.55) / 0.45))
      if (local >= 1) return
      const eased = local * local
      const dy = eased * h * dpr * st.speed
      const alpha = 1 - Math.pow(local, 1.6)
      if (local > 0.2 && st.gap > 1 - local) return // huecos que se abren entre franjas
      ctx.globalAlpha = alpha
      const sx = i * sw
      ctx.drawImage(s.src!, sx, 0, sw, h * dpr, sx, dy, sw, h * dpr)
    })
    ctx.globalAlpha = 1
  }, [canvasRef, stripWidth])

  const capture = useCallback(() => {
    const s = state.current
    const canvas = canvasRef.current
    if (!canvas) return
    const w = canvas.clientWidth
    const h = canvas.clientHeight
    const dpr = Math.min(window.devicePixelRatio || 1, 1.5)
    s.w = w
    s.h = h
    s.dpr = dpr
    canvas.width = Math.round(w * dpr)
    canvas.height = Math.round(h * dpr)
    const src = s.src ?? document.createElement('canvas')
    src.width = canvas.width
    src.height = canvas.height
    const sctx = src.getContext('2d')!
    sctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    drawRef.current(sctx, w, h)
    s.src = src

    const rand = rng(seed)
    const count = Math.ceil(w / stripWidth)
    // ruido 1D suave + jitter: franjas vecinas se parecen, pero no son iguales
    const knots = Array.from({ length: Math.ceil(count / 40) + 2 }, () => rand())
    s.strips = Array.from({ length: count }, (_, i) => {
      const t = i / 40
      const k = Math.floor(t)
      const f = t - k
      const smooth = knots[k] + (knots[k + 1] - knots[k]) * (f * f * (3 - 2 * f))
      return { start: smooth * 0.7 + rand() * 0.3, speed: 0.35 + rand() * 0.9, gap: rand() }
    })
    s.dirty = false
    render()
  }, [canvasRef, render, seed, stripWidth])

  const setProgress = useCallback(
    (p: number) => {
      const s = state.current
      s.progress = p
      if (s.dirty) capture()
      if (!s.raf) s.raf = requestAnimationFrame(render)
    },
    [capture, render],
  )

  /** Marca la fuente como desactualizada (se vuelve a pintar en el próximo setProgress). */
  const invalidate = useCallback(() => {
    state.current.dirty = true
  }, [])

  useEffect(() => {
    const onResize = () => {
      state.current.dirty = true
    }
    window.addEventListener('resize', onResize)
    const s = state.current
    return () => {
      window.removeEventListener('resize', onResize)
      cancelAnimationFrame(s.raf)
    }
  }, [])

  return { setProgress, capture, invalidate }
}
