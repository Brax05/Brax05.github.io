/** Persiana de líneas verticales; la escena anima .line-wipe > span (scaleY 1 → 0). */
export function LineWipe({ count = 28, color = '#0A0A0A' }: { count?: number; color?: string }) {
  return (
    <div aria-hidden="true" className="line-wipe pointer-events-none absolute inset-0 z-20 flex">
      {Array.from({ length: count }, (_, i) => (
        <span key={i} className="h-full flex-1 origin-top" style={{ background: color, marginRight: i % 3 === 0 ? 1 : 0 }} />
      ))}
    </div>
  )
}
