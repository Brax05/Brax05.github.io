/** Flecha gruesa de tinta (trazo con #rough). */
export function InkArrowUp({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 40 48" className={className} fill="none" stroke="currentColor" strokeLinecap="square">
      <g filter="url(#rough)">
        <path d="M20 44L20 6" strokeWidth="6" />
        <path d="M5 21L20 6L35 21" strokeWidth="6" />
      </g>
    </svg>
  )
}
