import { memo, useMemo } from 'react'
import { range, rng } from '../../lib/random'

/** Líneas de velocidad radiales tipo manga (focus lines). */
export const SpeedLines = memo(function SpeedLines({ className = '', count = 150, seed = 5, color = '#0A0A0A' }: { className?: string; count?: number; seed?: number; color?: string }) {
  const d = useMemo(() => {
    const r = rng(seed)
    const cx = 800
    const cy = 450
    let out = ''
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2 + range(r, -0.02, 0.02)
      const inner = range(r, 200, 420)
      const outer = 1300
      const half = range(r, 0.002, 0.014)
      const p = (rad: number, ang: number) => `${(cx + Math.cos(ang) * rad).toFixed(1)},${(cy + Math.sin(ang) * rad).toFixed(1)}`
      out += `M${p(inner, a)}L${p(outer, a - half)}L${p(outer, a + half)}Z`
    }
    return out
  }, [count, seed])
  return (
    <svg aria-hidden="true" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid slice" className={className}>
      <path d={d} fill={color} />
    </svg>
  )
})
