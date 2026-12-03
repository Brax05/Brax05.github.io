/** Lupa grabada. El centro del lente está en (100, 100) del viewBox 260×260. */
export const LENS = { cx: 100 / 260, cy: 100 / 260, r: 74 / 260 }

export function Magnifier({ className = '' }: { className?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 260 260" className={className} overflow="visible">
      <g filter="url(#rough)">
        <path d="M158 148L148 158L232 246C240 254 254 240 246 232Z" fill="#0A0A0A" />
        <path d="M168 160L160 168L236 244" stroke="#F4F1EA" strokeWidth="1.2" fill="none" opacity="0.6" />
        <path d="M150 150L140 140" stroke="#0A0A0A" strokeWidth="16" />
        <circle cx="100" cy="100" r="82" fill="none" stroke="#0A0A0A" strokeWidth="16" />
        <circle cx="100" cy="100" r="82" fill="none" stroke="url(#hatch-bone)" strokeWidth="10" opacity="0.5" />
        <circle cx="100" cy="100" r="73" fill="none" stroke="#F4F1EA" strokeWidth="1.5" />
        <path d="M48 76C56 54 74 40 96 36" fill="none" stroke="#F4F1EA" strokeWidth="4" strokeLinecap="round" opacity="0.85" />
        <path d="M46 96C46 92 47 88 48 85" fill="none" stroke="#F4F1EA" strokeWidth="4" strokeLinecap="round" opacity="0.85" />
      </g>
    </svg>
  )
}
