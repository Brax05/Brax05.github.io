import { useI18n } from '../../lib/i18n'
import { SIMPLE } from '../../lib/simple'

/** Mouse grabado con la rueda animada: deja claro que se avanza con la rueda. En táctil, "desliza". */
export function ScrollHint({ className = '' }: { className?: string }) {
  const { t } = useI18n()
  if (SIMPLE)
    return (
      <p className={`label-lg flex items-center gap-2 bg-ink px-3 py-2 text-bone shadow-[4px_4px_0_#E10600] ${className}`}>
        {t.hero.more} <span aria-hidden="true" className="text-blood">↓</span>
      </p>
    )
  return (
    <p className={`flex items-center gap-3 bg-ink py-2 pl-3 pr-4 text-bone shadow-[4px_4px_0_#E10600] ${className}`}>
      <svg aria-hidden="true" viewBox="0 0 20 30" className="h-7 w-auto shrink-0 pointer-coarse:hidden">
        <rect x="1.5" y="1.5" width="17" height="27" rx="8.5" fill="none" stroke="currentColor" strokeWidth="2.2" />
        <line x1="10" y1="1.5" x2="10" y2="11" stroke="currentColor" strokeWidth="1.4" />
        <rect className="animate-[wheel_1.6s_ease-in-out_infinite]" x="8.2" y="5" width="3.6" height="6" rx="1.8" fill="#E10600" />
      </svg>
      <span aria-hidden="true" className="hidden text-xl leading-none pointer-coarse:inline">↑</span>
      <span className="label-lg">
        <span className="pointer-coarse:hidden">{t.hero.wheel}</span>
        <span className="hidden pointer-coarse:inline">{t.hero.swipe}</span>
      </span>
      <span aria-hidden="true" className="animate-bounce text-lg leading-none text-blood pointer-coarse:hidden">↓</span>
    </p>
  )
}
