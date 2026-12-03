/**
 * Filtros y patrones SVG compartidos por todo el sitio.
 * No usar display:none: Firefox deja de resolver patrones/filtros referenciados.
 */
export function SvgDefs() {
  return (
    <svg aria-hidden="true" width="0" height="0" style={{ position: 'absolute', width: 0, height: 0, overflow: 'hidden' }}>
      <defs>
        {/* Bordes orgánicos para manchas de tinta */}
        <filter id="ink-edge" colorInterpolationFilters="sRGB" x="-20%" y="-20%" width="140%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.018" numOctaves="3" seed="4" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="22" xChannelSelector="R" yChannelSelector="G" />
        </filter>

        {/* Trazo "a mano": desplaza levemente las líneas de las ilustraciones */}
        <filter id="rough" colorInterpolationFilters="sRGB" x="-5%" y="-5%" width="110%" height="110%">
          <feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="2" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="3.5" xChannelSelector="R" yChannelSelector="G" />
        </filter>

        {/* Serif erosionada estática: desplazamiento fino + agujeros de desgaste */}
        <filter id="erosion" colorInterpolationFilters="sRGB" x="-5%" y="-10%" width="110%" height="120%">
          <feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="3" result="n" />
          <feDisplacementMap in="SourceGraphic" in2="n" scale="3" xChannelSelector="R" yChannelSelector="G" result="d" />
          <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="4" seed="9" result="n2" />
          <feColorMatrix in="n2" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -22 0 0 0 15.6" result="mask" />
          <feComposite in="d" in2="mask" operator="in" />
        </filter>

        {/* Igual que #erosion pero con escala animable (título HABLEMOS) */}
        <filter id="erosion-anim" colorInterpolationFilters="sRGB" x="-10%" y="-20%" width="120%" height="140%">
          <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="2" seed="12" result="n" />
          <feDisplacementMap id="erosion-anim-disp" in="SourceGraphic" in2="n" scale="140" xChannelSelector="R" yChannelSelector="G" result="d" />
          <feTurbulence type="fractalNoise" baseFrequency="0.06" numOctaves="4" seed="9" result="n2" />
          <feColorMatrix in="n2" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  -22 0 0 0 15.6" result="mask" />
          <feComposite in="d" in2="mask" operator="in" />
        </filter>

        {/* Tramados (hatching) */}
        <pattern id="hatch" width="4" height="4" patternUnits="userSpaceOnUse">
          <line x1="1" y1="0" x2="1" y2="4" stroke="#0A0A0A" strokeWidth="1.1" />
        </pattern>
        <pattern id="hatch-fine" width="3" height="3" patternUnits="userSpaceOnUse">
          <line x1="1" y1="0" x2="1" y2="3" stroke="#0A0A0A" strokeWidth="0.6" />
        </pattern>
        <pattern id="hatch-dense" width="2.4" height="4" patternUnits="userSpaceOnUse">
          <line x1="1" y1="0" x2="1" y2="4" stroke="#0A0A0A" strokeWidth="1.5" />
        </pattern>
        <pattern id="hatch-red" width="4" height="4" patternUnits="userSpaceOnUse">
          <line x1="1" y1="0" x2="1" y2="4" stroke="#5c0200" strokeWidth="1.4" />
        </pattern>
        <pattern id="hatch-bone" width="4" height="4" patternUnits="userSpaceOnUse">
          <line x1="1" y1="0" x2="1" y2="4" stroke="#F4F1EA" strokeWidth="0.9" />
        </pattern>
        <pattern id="hatch-cross" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <line x1="1" y1="0" x2="1" y2="5" stroke="#0A0A0A" strokeWidth="0.8" />
          <line x1="0" y1="1" x2="5" y2="1" stroke="#0A0A0A" strokeWidth="0.5" />
        </pattern>
        <pattern id="hatch-diag" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(-35)">
          <line x1="1" y1="0" x2="1" y2="5" stroke="#0A0A0A" strokeWidth="0.9" />
        </pattern>
      </defs>
    </svg>
  )
}
