import type { ReactNode } from 'react'
import type { Area } from '../../data/stack'

/** Figuras grabadas para cada área de la lámina (viewBox 200×120). */
function Fig({ children }: { children: ReactNode }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 200 120" className="h-full w-full">
      <g filter="url(#rough)" stroke="#0A0A0A" strokeLinejoin="round" strokeLinecap="round" fill="none">
        {children}
      </g>
    </svg>
  )
}

const Frontend = ({ c }: { c: string }) => (
  <Fig>
    <rect x="30" y="14" width="140" height="92" fill="#F4F1EA" strokeWidth="2.6" />
    <rect x="30" y="14" width="140" height="16" fill="#0A0A0A" />
    {[40, 50, 60].map((x) => (
      <circle key={x} cx={x} cy="22" r="3" fill="#F4F1EA" stroke="none" />
    ))}
    <rect x="40" y="40" width="58" height="56" fill="url(#hatch)" strokeWidth="1.6" />
    <rect x="106" y="40" width="54" height="14" fill={c} strokeWidth="1.6" />
    <g strokeWidth="1.6">
      <line x1="106" y1="64" x2="160" y2="64" />
      <line x1="106" y1="72" x2="150" y2="72" />
      <line x1="106" y1="80" x2="156" y2="80" />
    </g>
    <rect x="106" y="86" width="26" height="10" rx="5" fill="#0A0A0A" stroke="none" />
    <path d="M128 70L128 100L136 92L142 104L148 101L142 89L152 88Z" fill="#F4F1EA" strokeWidth="2" />
  </Fig>
)

const Backend = ({ c }: { c: string }) => (
  <Fig>
    {[16, 46, 76].map((y, i) => (
      <g key={y}>
        <rect x="34" y={y} width="88" height="26" fill="#F4F1EA" strokeWidth="2.4" />
        <rect x="34" y={y} width="20" height="26" fill="url(#hatch-dense)" strokeWidth="0" />
        <circle cx="106" cy={y + 13} r="4" fill={i === 1 ? c : '#0A0A0A'} strokeWidth="1.4" />
        <line x1="62" y1={y + 9} x2="92" y2={y + 9} strokeWidth="1.4" />
        <line x1="62" y1={y + 17} x2="84" y2={y + 17} strokeWidth="1.4" />
      </g>
    ))}
    {/* base de datos */}
    <path d="M140 34L140 92C140 100 176 100 176 92L176 34" fill="#F4F1EA" strokeWidth="2.4" />
    <path d="M140 34L140 92C140 100 158 100 158 98L158 36Z" fill="url(#hatch)" stroke="none" />
    <ellipse cx="158" cy="34" rx="18" ry="6" fill="#F4F1EA" strokeWidth="2.4" />
    <path d="M140 54C140 61 176 61 176 54M140 74C140 81 176 81 176 74" strokeWidth="1.6" />
    <path d="M122 59L140 59" strokeWidth="2" strokeDasharray="3 3" />
  </Fig>
)

const Testing = ({ c }: { c: string }) => (
  <Fig>
    <rect x="36" y="12" width="92" height="100" fill="#F4F1EA" strokeWidth="2.6" />
    <rect x="62" y="6" width="40" height="12" fill="#0A0A0A" stroke="none" />
    {[34, 54, 74, 94].map((y, i) => (
      <g key={y}>
        <rect x="46" y={y - 7} width="12" height="12" strokeWidth="1.8" fill={i < 3 ? c : '#F4F1EA'} />
        {i < 3 && <path d={`M48 ${y - 1}L51 ${y + 2}L57 ${y - 5}`} strokeWidth="2" />}
        <line x1="66" y1={y} x2={110 - i * 6} y2={y} strokeWidth="1.6" />
      </g>
    ))}
    {/* lupa */}
    <circle cx="140" cy="66" r="24" fill="#F4F1EA" fillOpacity="0.4" strokeWidth="7" />
    <path d="M124 56C128 48 134 44 142 43" stroke="#F4F1EA" strokeWidth="3" />
    <path d="M157 83L180 108" strokeWidth="10" />
  </Fig>
)

const Games = ({ c }: { c: string }) => (
  <Fig>
    {/* cubo isométrico tramado */}
    <path d="M58 24L94 42L58 60L22 42Z" fill="#F4F1EA" strokeWidth="2.4" />
    <path d="M22 42L58 60L58 100L22 82Z" fill="url(#hatch)" strokeWidth="2.4" />
    <path d="M94 42L58 60L58 100L94 82Z" fill="url(#hatch-dense)" strokeWidth="2.4" />
    {/* teléfono */}
    <rect x="120" y="14" width="52" height="94" rx="8" fill="#0A0A0A" strokeWidth="2.4" />
    <rect x="126" y="24" width="40" height="74" rx="2" fill="#F4F1EA" strokeWidth="1.4" />
    {[0, 1, 2].map((r) =>
      [0, 1].map((col) => <rect key={`${r}${col}`} x={130 + col * 18} y={30 + r * 22} width="14" height="16" fill={r === 0 && col === 0 ? c : 'url(#hatch)'} strokeWidth="1.2" />),
    )}
  </Fig>
)

export function PlateFigure({ area }: { area: Area }) {
  const C = { frontend: Frontend, backend: Backend, testing: Testing, games: Games }[area.id]
  return <C c={area.color} />
}
