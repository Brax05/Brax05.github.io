import { useI18n } from '../../lib/i18n'
import { setSimple, SIMPLE } from '../../lib/simple'

/** Alterna entre la versión animada y la vista simple (recarga la página). */
export function SimpleToggle({ className = '', compact = false }: { className?: string; compact?: boolean }) {
  const { t } = useI18n()
  const label = SIMPLE ? t.nav.animated : t.nav.simple
  const hint = SIMPLE ? t.nav.animatedHint : t.nav.simpleHint
  return (
    <button
      type="button"
      onClick={() => setSimple(!SIMPLE)}
      aria-pressed={SIMPLE}
      className={`group flex items-center gap-2 border-2 border-ink bg-yolk px-3 py-1.5 text-left text-ink shadow-[3px_3px_0_#0A0A0A] transition-[translate,box-shadow] duration-150 hover:-translate-y-0.5 hover:shadow-[4px_4px_0_#0A0A0A] active:translate-y-0.5 active:shadow-none ${className}`}
    >
      <svg aria-hidden="true" viewBox="0 0 16 16" className="h-4 w-4 shrink-0">
        {SIMPLE ? (
          <path d="M3 8a5 5 0 1 0 1.5-3.6M3 2v3h3" fill="none" stroke="currentColor" strokeWidth="2" />
        ) : (
          <path d="M9 1L3 9h4l-1 6 6-8H8z" fill="currentColor" />
        )}
      </svg>
      <span className="label-lg leading-tight">
        {label}
        {!compact && <span className="block text-[10px] normal-case tracking-normal opacity-75">{hint}</span>}
      </span>
    </button>
  )
}
