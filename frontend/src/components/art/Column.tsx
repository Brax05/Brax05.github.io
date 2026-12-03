type Tone = 'bone' | 'red'
const TONES: Record<Tone, { fill: string; line: string; hatch: string; dense: string }> = {
  bone: { fill: '#F4F1EA', line: '#0A0A0A', hatch: 'url(#hatch)', dense: 'url(#hatch-dense)' },
  red: { fill: '#E10600', line: '#3a0100', hatch: 'url(#hatch-red)', dense: 'url(#hatch-red)' },
}

/** Cuerpo de la columna en coordenadas 0..100 × 0..600 (para anidar en otros SVG). */
export function ColumnBody({ tone = 'bone' }: { tone?: Tone }) {
  const t = TONES[tone]
  const flutes = [24, 32, 40, 48, 56, 64, 72]
  return (
    <g stroke={t.line} strokeLinejoin="round">
      <rect x="2" y="0" width="96" height="16" fill={t.fill} strokeWidth="2" />
      <path d="M6 16L94 16C90 30 80 36 50 36C20 36 10 30 6 16Z" fill={t.fill} strokeWidth="2" />
      <path d="M6 16L94 16C90 30 80 36 50 36C20 36 10 30 6 16Z" fill={t.hatch} stroke="none" opacity="0.6" />
      <rect x="14" y="36" width="72" height="8" fill={t.fill} strokeWidth="1.6" />
      <path d="M14 44L86 44L84 560L16 560Z" fill={t.fill} strokeWidth="2" />
      <path d="M14 44L32 44L31 560L16 560Z" fill={t.dense} stroke="none" opacity="0.9" />
      <path d="M68 44L86 44L84 560L70 560Z" fill={t.hatch} stroke="none" opacity="0.75" />
      <g strokeWidth="0.8" opacity="0.7">
        {flutes.map((x) => (
          <line key={x} x1={x} y1="46" x2={x - (x - 50) * 0.03} y2="558" />
        ))}
      </g>
      <rect x="8" y="560" width="84" height="12" rx="6" fill={t.fill} strokeWidth="2" />
      <rect x="2" y="572" width="96" height="28" fill={t.fill} strokeWidth="2" />
      <rect x="2" y="586" width="96" height="14" fill={t.hatch} stroke="none" opacity="0.7" />
    </g>
  )
}

/** Panel arquitectónico con columnata (marco del portal en el Hero). */
export function Colonnade({ columns = 5, className = '' }: { columns?: number; className?: string }) {
  const W = 600
  const H = 640
  const cw = W / columns
  return (
    <svg aria-hidden="true" viewBox={`0 0 ${W} ${H}`} preserveAspectRatio="none" className={className}>
      <g filter="url(#rough)">
        <rect x="0" y="0" width={W} height={H} fill="#F4F1EA" stroke="#0A0A0A" strokeWidth="4" />
        <rect x="0" y="0" width={W} height="40" fill="url(#hatch)" />
        {Array.from({ length: columns }, (_, i) => (
          <svg key={i} x={i * cw + cw * 0.18} y="40" width={cw * 0.64} height={H - 40} viewBox="0 0 100 600" preserveAspectRatio="none">
            <ColumnBody />
          </svg>
        ))}
        <rect x="0" y={H - 24} width={W} height="24" fill="url(#hatch-dense)" />
      </g>
    </svg>
  )
}
