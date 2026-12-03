import type { ReactNode } from 'react'

/** Viñeta ilustrada en tramado para cada proyecto (viewBox 400×300). */
function Frame({ children, bg = '#F4F1EA' }: { children: ReactNode; bg?: string }) {
  return (
    <svg aria-hidden="true" viewBox="0 0 400 300" preserveAspectRatio="xMidYMid meet" className="h-full w-full">
      <rect width="400" height="300" fill={bg} />
      <g filter="url(#rough)" stroke="#0A0A0A" strokeLinejoin="round" strokeLinecap="round">
        {children}
      </g>
    </svg>
  )
}

const Microverse = () => (
  <Frame>
    <rect width="400" height="300" fill="url(#hatch-fine)" opacity="0.25" stroke="none" />
    {/* teléfono */}
    <rect x="130" y="120" width="140" height="200" rx="18" fill="#0A0A0A" strokeWidth="3" />
    <rect x="142" y="134" width="116" height="186" rx="8" fill="#F4F1EA" strokeWidth="2" />
    <rect x="142" y="134" width="116" height="186" fill="url(#hatch)" opacity="0.35" stroke="none" />
    {/* célula que sale de la pantalla (AR) */}
    <ellipse cx="200" cy="112" rx="92" ry="78" fill="#F4F1EA" strokeWidth="3.5" />
    <ellipse cx="200" cy="112" rx="92" ry="78" fill="url(#hatch-diag)" opacity="0.35" stroke="none" />
    <ellipse cx="214" cy="104" rx="30" ry="26" fill="#2FD36B" strokeWidth="3" />
    <ellipse cx="214" cy="104" rx="30" ry="26" fill="url(#hatch)" opacity="0.5" stroke="none" />
    <circle cx="220" cy="98" r="9" fill="#0A0A0A" />
    <path d="M140 90C150 76 168 78 172 92C176 106 158 112 148 104" fill="none" strokeWidth="2.4" />
    <path d="M246 150C258 140 274 146 272 160" fill="none" strokeWidth="2.4" />
    <ellipse cx="160" cy="140" rx="16" ry="8" fill="#1FA4E0" strokeWidth="2" transform="rotate(-20 160 140)" />
    <ellipse cx="262" cy="76" rx="12" ry="6" fill="#1FA4E0" strokeWidth="2" transform="rotate(30 262 76)" />
    {/* esquinas AR */}
    <g fill="none" strokeWidth="3">
      <path d="M96 40L96 24L112 24" />
      <path d="M304 40L304 24L288 24" />
      <path d="M96 190L96 206L112 206" />
      <path d="M304 190L304 206L288 206" />
    </g>
  </Frame>
)

const Cloe = () => (
  <Frame>
    <rect width="400" height="300" fill="url(#hatch)" opacity="0.18" stroke="none" />
    {/* monitor */}
    <rect x="70" y="120" width="260" height="150" fill="#0A0A0A" strokeWidth="3" />
    <rect x="82" y="132" width="236" height="126" fill="#F4F1EA" strokeWidth="1.5" />
    <g strokeWidth="1.4" opacity="0.7">
      {[150, 166, 182, 198, 214].map((y, i) => (
        <line key={y} x1="96" y1={y} x2={96 + 90 + ((i * 37) % 90)} y2={y} />
      ))}
    </g>
    <path d="M180 270L170 296L230 296L220 270Z" fill="#F4F1EA" strokeWidth="2.6" />
    {/* mascota sentada en el borde del monitor */}
    <path d="M196 120C186 82 206 56 240 56C276 56 294 84 284 120Z" fill="#F4F1EA" strokeWidth="3.2" />
    <path d="M196 120C190 100 196 84 206 76L212 120Z" fill="url(#hatch-dense)" stroke="none" opacity="0.8" />
    <path d="M214 62L206 38L228 56" fill="#F4F1EA" strokeWidth="3" />
    <path d="M262 58L282 38L276 64" fill="#F4F1EA" strokeWidth="3" />
    <circle cx="228" cy="88" r="6" fill="#0A0A0A" />
    <circle cx="258" cy="88" r="6" fill="#0A0A0A" />
    <path d="M236 102C240 108 248 108 252 102" fill="none" strokeWidth="2.4" />
    <ellipse cx="216" cy="100" rx="7" ry="4" fill="#F5D90A" strokeWidth="1" />
    <ellipse cx="270" cy="100" rx="7" ry="4" fill="#F5D90A" strokeWidth="1" />
    {/* burbuja */}
    <path d="M296 26L376 26L376 70L322 70L308 84L310 70L296 70Z" fill="#F4F1EA" strokeWidth="2.6" />
    <circle cx="320" cy="48" r="4" fill="#0A0A0A" />
    <circle cx="336" cy="48" r="4" fill="#0A0A0A" />
    <circle cx="352" cy="48" r="4" fill="#0A0A0A" />
  </Frame>
)

const Swarm = () => {
  // grafo de agentes: posturas a favor / neutral / en contra
  const nodes: [number, number, string][] = [
    [70, 70, '#2FD36B'], [150, 40, '#F5D90A'], [230, 80, '#E10600'], [320, 50, '#2FD36B'],
    [110, 160, '#F4F1EA'], [200, 150, '#2FD36B'], [290, 170, '#F5D90A'], [60, 240, '#E10600'],
    [160, 250, '#F4F1EA'], [250, 240, '#2FD36B'], [340, 230, '#E10600'],
  ]
  const edges = [[0, 1], [1, 2], [2, 3], [0, 4], [1, 5], [2, 5], [3, 6], [4, 5], [5, 6], [4, 7], [4, 8], [5, 8], [5, 9], [6, 9], [6, 10], [8, 9], [9, 10], [7, 8]]
  return (
    <Frame>
      <rect width="400" height="300" fill="url(#hatch-fine)" opacity="0.2" stroke="none" />
      <g strokeWidth="1.6" opacity="0.8">
        {edges.map(([a, b]) => (
          <line key={`${a}-${b}`} x1={nodes[a][0]} y1={nodes[a][1]} x2={nodes[b][0]} y2={nodes[b][1]} />
        ))}
      </g>
      {nodes.map(([x, y, c], i) => (
        <g key={i}>
          <circle cx={x} cy={y} r={i === 5 ? 22 : 15} fill={c} strokeWidth="2.6" />
          <circle cx={x} cy={y} r={i === 5 ? 22 : 15} fill="url(#hatch)" opacity="0.45" stroke="none" />
        </g>
      ))}
      {/* burbuja de una publicación */}
      <path d="M222 112L330 112L330 140L250 140L238 152L240 140L222 140Z" fill="#F4F1EA" strokeWidth="2.4" />
      <line x1="232" y1="122" x2="316" y2="122" strokeWidth="1.6" />
      <line x1="232" y1="131" x2="290" y2="131" strokeWidth="1.6" />
      {/* termómetro de posturas */}
      <rect x="360" y="70" width="18" height="180" fill="#F4F1EA" strokeWidth="2.4" />
      <rect x="360" y="70" width="18" height="50" fill="#E10600" strokeWidth="0" />
      <rect x="360" y="120" width="18" height="70" fill="#F5D90A" strokeWidth="0" />
      <rect x="360" y="190" width="18" height="60" fill="#2FD36B" strokeWidth="0" />
      <rect x="360" y="70" width="18" height="180" fill="none" strokeWidth="2.4" />
    </Frame>
  )
}

const Robot = () => (
  <Frame>
    <rect width="400" height="300" fill="url(#hatch)" opacity="0.14" stroke="none" />
    <line x1="0" y1="262" x2="400" y2="262" strokeWidth="3" />
    {/* chasis */}
    <rect x="96" y="176" width="200" height="56" rx="6" fill="#F4F1EA" strokeWidth="3" />
    <rect x="96" y="176" width="200" height="18" fill="url(#hatch-dense)" strokeWidth="0" />
    <rect x="96" y="176" width="200" height="56" rx="6" fill="none" strokeWidth="3" />
    <rect x="136" y="200" width="60" height="20" fill="#0A0A0A" />
    <text x="166" y="214" textAnchor="middle" fill="#2FD36B" stroke="none" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="700">
      LLM
    </text>
    {/* ruedas mecanum */}
    {[118, 274].map((x) => (
      <g key={x}>
        <circle cx={x} cy="240" r="24" fill="#0A0A0A" />
        <circle cx={x} cy="240" r="24" fill="url(#hatch-bone)" opacity="0.4" stroke="none" />
        <circle cx={x} cy="240" r="8" fill="#F4F1EA" strokeWidth="2" />
      </g>
    ))}
    {/* cámara de profundidad */}
    <rect x="220" y="140" width="64" height="22" rx="4" fill="#0A0A0A" />
    <circle cx="236" cy="151" r="6" fill="#1FA4E0" stroke="#F4F1EA" strokeWidth="1.5" />
    <circle cx="266" cy="151" r="6" fill="#F4F1EA" strokeWidth="1.5" />
    <line x1="252" y1="162" x2="252" y2="176" strokeWidth="5" />
    {/* brazo */}
    <path d="M130 176L130 130L190 84" fill="none" strokeWidth="12" />
    <path d="M130 176L130 130L190 84" fill="none" strokeWidth="6" stroke="#F4F1EA" />
    <circle cx="130" cy="130" r="9" fill="#F5D90A" strokeWidth="2.4" />
    <circle cx="190" cy="84" r="7" fill="#F5D90A" strokeWidth="2.4" />
    <path d="M196 78L214 66M198 90L218 92" strokeWidth="4" />
    {/* señal */}
    <path d="M300 112C312 100 312 84 300 72M314 120C332 102 332 82 314 64" fill="none" strokeWidth="2.4" />
  </Frame>
)

const CarreraULS = () => (
  <Frame>
    <rect width="400" height="300" fill="url(#hatch-fine)" opacity="0.18" stroke="none" />
    <rect x="44" y="28" width="312" height="244" fill="#F4F1EA" strokeWidth="3" />
    <rect x="44" y="28" width="312" height="24" fill="#0A0A0A" />
    {[58, 72, 86].map((x) => (
      <circle key={x} cx={x} cy="40" r="4" fill="#F4F1EA" stroke="none" />
    ))}
    <g strokeWidth="2">
      {[220, 256, 292, 326].map((x) => (
        <line key={x} x1={x} y1="40" x2={x + 24} y2="40" stroke="#F4F1EA" />
      ))}
    </g>
    {/* edificio con columnas */}
    <path d="M90 134L200 82L310 134Z" fill="#F4F1EA" strokeWidth="3" />
    <path d="M90 134L200 82L200 134Z" fill="url(#hatch)" strokeWidth="0" />
    <rect x="98" y="134" width="204" height="10" fill="#F4F1EA" strokeWidth="2.4" />
    {[112, 146, 180, 214, 248, 282].map((x) => (
      <g key={x}>
        <rect x={x} y="144" width="14" height="66" fill="#F4F1EA" strokeWidth="2" />
        <rect x={x} y="144" width="5" height="66" fill="url(#hatch-dense)" strokeWidth="0" />
      </g>
    ))}
    <rect x="90" y="210" width="220" height="12" fill="url(#hatch)" strokeWidth="2.4" />
    {/* tarjetas de noticias */}
    <rect x="70" y="234" width="80" height="26" fill="#1FA4E0" strokeWidth="2" />
    <rect x="160" y="234" width="80" height="26" fill="#F4F1EA" strokeWidth="2" />
    <rect x="250" y="234" width="80" height="26" fill="#F4F1EA" strokeWidth="2" />
  </Frame>
)

const Namisok = () => (
  <Frame>
    <rect width="400" height="300" fill="url(#hatch)" opacity="0.14" stroke="none" />
    <rect x="130" y="20" width="140" height="264" rx="18" fill="#0A0A0A" strokeWidth="3" />
    <rect x="142" y="40" width="116" height="226" rx="4" fill="#F4F1EA" strokeWidth="1.5" />
    {/* tablero de pictogramas */}
    {[0, 1, 2].map((r) =>
      [0, 1].map((c) => {
        const x = 152 + c * 54
        const y = 52 + r * 58
        const hl = r === 1 && c === 0
        return (
          <g key={`${r}${c}`}>
            <rect x={x} y={y} width="46" height="48" fill={hl ? '#F5D90A' : '#F4F1EA'} strokeWidth="2" />
            <circle cx={x + 23} cy={y + 20} r="9" fill={hl ? '#F4F1EA' : 'url(#hatch)'} strokeWidth="1.6" />
            <line x1={x + 10} y1={y + 39} x2={x + 36} y2={y + 39} strokeWidth="1.6" />
          </g>
        )
      }),
    )}
    <rect x="152" y="230" width="96" height="24" rx="12" fill="#0A0A0A" stroke="none" />
    {/* ondas de voz */}
    <path d="M286 120C300 134 300 158 286 172M302 104C326 128 326 164 302 188M318 88C352 122 352 170 318 204" fill="none" strokeWidth="3" stroke="#E10600" />
    <path d="M60 110L112 110L112 150L80 150L68 162L70 150L60 150Z" fill="#F4F1EA" strokeWidth="2.4" />
    <text x="86" y="136" textAnchor="middle" fill="#0A0A0A" stroke="none" fontFamily="Playfair Display SC, serif" fontWeight="900" fontSize="16">
      ¡Hola!
    </text>
  </Frame>
)

const Gasify = () => (
  <Frame>
    {/* pizarra técnica: cuadrícula + red de cañerías a escala */}
    <g stroke="#0A0A0A" strokeWidth="0.5" opacity="0.35">
      {Array.from({ length: 21 }, (_, i) => (
        <line key={`v${i}`} x1={i * 20} y1="0" x2={i * 20} y2="300" />
      ))}
      {Array.from({ length: 16 }, (_, i) => (
        <line key={`h${i}`} x1="0" y1={i * 20} x2="400" y2={i * 20} />
      ))}
    </g>
    <path d="M60 240L60 140L180 140L180 60L320 60M180 140L300 140L300 220M120 140L120 220" fill="none" strokeWidth="9" />
    <path d="M60 240L60 140L180 140L180 60L320 60M180 140L300 140L300 220M120 140L120 220" fill="none" strokeWidth="4" stroke="#F4F1EA" />
    {/* tramo crítico resaltado */}
    <path d="M180 140L180 60L320 60" fill="none" strokeWidth="4" stroke="#E10600" />
    {/* regulador */}
    <rect x="44" y="236" width="32" height="28" fill="#F5D90A" strokeWidth="2.6" />
    <text x="60" y="255" textAnchor="middle" fill="#0A0A0A" stroke="none" fontFamily="JetBrains Mono, monospace" fontSize="11" fontWeight="700">R</text>
    {/* artefactos */}
    {[[320, 60], [300, 220], [120, 220]].map(([x, y]) => (
      <g key={`${x}${y}`}>
        <circle cx={x} cy={y} r="13" fill="#F4F1EA" strokeWidth="2.6" />
        <path d={`M${x} ${y + 6}C${x - 7} ${y} ${x - 2} ${y - 4} ${x} ${y - 8}C${x + 2} ${y - 3} ${x + 7} ${y} ${x} ${y + 6}Z`} fill="#1FA4E0" strokeWidth="1.4" />
      </g>
    ))}
    {/* cotas */}
    <g strokeWidth="1.2">
      <line x1="60" y1="120" x2="180" y2="120" />
      <line x1="60" y1="114" x2="60" y2="126" />
      <line x1="180" y1="114" x2="180" y2="126" />
    </g>
    <text x="120" y="114" textAnchor="middle" fill="#0A0A0A" stroke="none" fontFamily="JetBrains Mono, monospace" fontSize="11">6,0 m</text>
    <rect x="214" y="78" width="96" height="40" fill="#F4F1EA" strokeWidth="2" />
    <text x="262" y="94" textAnchor="middle" fill="#0A0A0A" stroke="none" fontFamily="JetBrains Mono, monospace" fontSize="10">ΔP 38 Pa</text>
    <text x="262" y="110" textAnchor="middle" fill="#E10600" stroke="none" fontFamily="JetBrains Mono, monospace" fontSize="10" fontWeight="700">CRÍTICO</text>
  </Frame>
)

const ART: Record<string, () => ReactNode> = {
  gasify66: Gasify,
  microverse: Microverse,
  cloe: Cloe,
  'swarm-simulator': Swarm,
  'robot-x3': Robot,
  'carrera-uls': CarreraULS,
  namisok: Namisok,
}

export function ProjectArt({ slug, imageUrl, title }: { slug: string; imageUrl?: string | null; title: string }) {
  if (imageUrl) {
    return <img src={imageUrl} alt={title} loading="lazy" decoding="async" className="h-full w-full object-cover grayscale contrast-125" />
  }
  const Art = ART[slug] ?? Swarm
  return <Art />
}
