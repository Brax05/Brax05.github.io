/** PRNG con semilla (mulberry32): el arte procedural es estable entre renders. */
export function rng(seed: number) {
  let a = seed >>> 0
  return () => {
    a = (a + 0x6d2b79f5) >>> 0
    let t = a
    t = Math.imul(t ^ (t >>> 15), t | 1)
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61)
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

export const range = (r: () => number, min: number, max: number) => min + r() * (max - min)

/** Curva cerrada suave (Catmull-Rom → Bézier) a partir de puntos. */
export function closedSmoothPath(pts: [number, number][]) {
  const n = pts.length
  let d = `M${pts[0][0].toFixed(1)},${pts[0][1].toFixed(1)}`
  for (let i = 0; i < n; i++) {
    const p0 = pts[(i - 1 + n) % n]
    const p1 = pts[i]
    const p2 = pts[(i + 1) % n]
    const p3 = pts[(i + 2) % n]
    const c1x = p1[0] + (p2[0] - p0[0]) / 6
    const c1y = p1[1] + (p2[1] - p0[1]) / 6
    const c2x = p2[0] - (p3[0] - p1[0]) / 6
    const c2y = p2[1] - (p3[1] - p1[1]) / 6
    d += `C${c1x.toFixed(1)},${c1y.toFixed(1)} ${c2x.toFixed(1)},${c2y.toFixed(1)} ${p2[0].toFixed(1)},${p2[1].toFixed(1)}`
  }
  return d + 'Z'
}

/** Mancha de tinta: contorno radial irregular con algunos picos. */
export function blobPath(cx: number, cy: number, r: number, seed: number, points = 22) {
  const rand = rng(seed)
  const pts: [number, number][] = []
  for (let i = 0; i < points; i++) {
    const a = (i / points) * Math.PI * 2 + range(rand, -0.08, 0.08)
    const spike = rand() > 0.78 ? range(rand, 1.25, 1.7) : range(rand, 0.72, 1.08)
    pts.push([cx + Math.cos(a) * r * spike, cy + Math.sin(a) * r * spike])
  }
  return closedSmoothPath(pts)
}
