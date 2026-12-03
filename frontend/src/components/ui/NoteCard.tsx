import type { ReactNode } from 'react'

/** Tarjeta blanca rectangular tipo "nota" que flota sobre la escena. */
export function NoteCard({ children, className = '', kicker }: { children: ReactNode; className?: string; kicker?: string }) {
  return (
    <div className={`note ${className}`}>
      {kicker && <p className="label mb-1 text-blood">{kicker}</p>}
      {children}
    </div>
  )
}
