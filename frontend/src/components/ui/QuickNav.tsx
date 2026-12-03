import { SECTIONS } from '../../data/sections'
import { useI18n } from '../../lib/i18n'
import { jumpTo } from '../../lib/lenis'

/** Accesos rápidos: saltan a una sección sin recorrer todo el portafolio. */
export function QuickNav({ className = '', variant = 'row' }: { className?: string; variant?: 'row' | 'list' }) {
  const { t } = useI18n()
  const links = SECTIONS.map((id, i) => (
    <a
      key={id}
      href={`#${id}`}
      onClick={(e) => {
        e.preventDefault()
        jumpTo(id)
      }}
      className={
        variant === 'list'
          ? 'group/item flex items-baseline gap-3 border-b border-ink/20 px-3 py-1.5 transition-colors last:border-b-0 hover:bg-blood hover:text-bone'
          : 'label group/item flex items-center gap-1.5 border-2 border-ink bg-bone px-2.5 py-1.5 text-ink shadow-[3px_3px_0_#0A0A0A] transition-[translate,box-shadow,background-color,color] duration-150 hover:-translate-y-0.5 hover:bg-blood hover:text-bone active:translate-y-0.5 active:shadow-none'
      }
    >
      <span className="label text-blood transition-colors group-hover/item:text-bone">{String(i + 1).padStart(2, '0')}</span>
      <span className={variant === 'list' ? 'font-display text-lg font-black leading-tight [font-variant-ligatures:none]' : ''}>{t.nav.items[id]}</span>
      {variant === 'list' && (
        <span aria-hidden="true" className="ml-auto text-sm opacity-0 transition-opacity group-hover/item:opacity-100">
          →
        </span>
      )}
    </a>
  ))
  if (variant === 'list')
    return (
      <nav aria-label={t.nav.jump} className={`note p-0 ${className}`}>
        <p className="label bg-ink px-3 py-1.5 text-bone">{t.nav.jump}</p>
        {links}
      </nav>
    )
  return (
    <nav aria-label={t.nav.jump} className={`flex flex-wrap items-center justify-center gap-2 ${className}`}>
      <span className="label mr-1 bg-bone px-1.5 text-ink">{t.nav.jump}</span>
      {links}
    </nav>
  )
}
