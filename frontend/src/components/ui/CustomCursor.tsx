import { useEffect, useRef, useState } from 'react'
import { gsap } from '../../lib/gsap'

/**
 * Cursor circular blanco. Cualquier elemento con data-cursor="TEXTO" lo agranda
 * y muestra la etiqueta (tipo "MANTÉN PARA VERTER"); links y botones sólo lo agrandan.
 */
export function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null)
  const [label, setLabel] = useState('')
  const [enabled, setEnabled] = useState(false)

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine)')
    const update = () => setEnabled(mq.matches)
    update()
    mq.addEventListener('change', update)
    return () => mq.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    if (!enabled || !dot.current) return
    document.documentElement.classList.add('has-cursor')
    const el = dot.current
    gsap.set(el, { xPercent: -50, yPercent: -50, x: innerWidth / 2, y: innerHeight / 2 })
    // posición directa (sin easing): el cursor tiene que ir pegado al mouse
    const setX = gsap.quickSetter(el, 'x', 'px')
    const setY = gsap.quickSetter(el, 'y', 'px')

    const move = (e: PointerEvent) => {
      setX(e.clientX)
      setY(e.clientY)
    }
    const over = (e: PointerEvent) => {
      const t = e.target as Element | null
      const tagged = t?.closest<HTMLElement>('[data-cursor]')
      const interactive = t?.closest('a, button, input, textarea, [role="button"]')
      const text = tagged?.dataset.cursor ?? ''
      setLabel(text)
      gsap.to(el, { width: text ? 92 : interactive ? 34 : 14, height: text ? 92 : interactive ? 34 : 14, duration: 0.3, ease: 'power3.out' })
    }
    const down = () => gsap.to(el, { scale: 0.85, duration: 0.15 })
    const up = () => gsap.to(el, { scale: 1, duration: 0.3, ease: 'back.out(3)' })
    const leave = () => gsap.to(el, { opacity: 0, duration: 0.2 })
    const enter = () => gsap.to(el, { opacity: 1, duration: 0.2 })

    window.addEventListener('pointermove', move)
    window.addEventListener('pointerover', over)
    window.addEventListener('pointerdown', down)
    window.addEventListener('pointerup', up)
    document.addEventListener('pointerleave', leave)
    document.addEventListener('pointerenter', enter)
    return () => {
      document.documentElement.classList.remove('has-cursor')
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerover', over)
      window.removeEventListener('pointerdown', down)
      window.removeEventListener('pointerup', up)
      document.removeEventListener('pointerleave', leave)
      document.removeEventListener('pointerenter', enter)
    }
  }, [enabled])

  if (!enabled) return null
  return (
    <div
      ref={dot}
      aria-hidden="true"
      className="pointer-events-none fixed left-0 top-0 z-[100] flex will-change-transform h-[14px] w-[14px] items-center justify-center rounded-full border border-ink bg-bone"
    >
      {label && <span className="label px-2 text-center text-[9px] leading-tight text-ink">{label}</span>}
    </div>
  )
}
