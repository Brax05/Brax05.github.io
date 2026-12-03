import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { SECTIONS } from '../../data/sections'
import { useI18n } from '../../lib/i18n'
import { jumpTo, jumpToTop } from '../../lib/lenis'
import { SimpleToggle } from './SimpleToggle'

export function Header() {
  const { t, toggle } = useI18n()
  const [open, setOpen] = useState(false)
  const menu = useRef<HTMLDivElement>(null)
  const trigger = useRef<HTMLButtonElement>(null)

  // cerrar con Escape o click fuera
  useEffect(() => {
    if (!open) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false)
        trigger.current?.focus()
      }
    }
    const onDown = (e: PointerEvent) => {
      if (!menu.current?.contains(e.target as Node)) setOpen(false)
    }
    document.addEventListener('keydown', onKey)
    document.addEventListener('pointerdown', onDown)
    return () => {
      document.removeEventListener('keydown', onKey)
      document.removeEventListener('pointerdown', onDown)
    }
  }, [open])

  const go = (id: string) => {
    setOpen(false)
    jumpTo(id)
  }

  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-[80] flex items-start justify-between gap-2 p-4 md:p-6">
      <a
        href="#top"
        onClick={(e) => {
          e.preventDefault()
          jumpToTop()
        }}
        className="label pointer-events-auto shrink-0 bg-ink px-2 py-1 text-bone"
      >
        {t.header.brand}
      </a>
      <div className="pointer-events-auto flex items-center gap-2">
        {/* índice: saltar a cualquier sección desde cualquier punto */}
        <div ref={menu} className="relative">
          <button
            ref={trigger}
            type="button"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="site-index"
            aria-label={open ? t.nav.close : t.nav.index}
            className="label flex items-center gap-2 rounded-full border border-ink bg-blood px-3 py-2 text-bone transition-transform hover:-translate-y-0.5"
          >
            <svg aria-hidden="true" viewBox="0 0 14 10" className="h-2.5 w-3.5">
              {open ? (
                <path d="M2 0l10 10M12 0L2 10" stroke="currentColor" strokeWidth="2" />
              ) : (
                <path d="M0 1h14M0 5h14M0 9h14" stroke="currentColor" strokeWidth="2" />
              )}
            </svg>
            {t.nav.index}
          </button>
          {open && (
            <nav
              id="site-index"
              aria-label={t.nav.index}
              className="note absolute right-0 top-full mt-3 w-64 max-w-[calc(100vw-2rem)] p-0"
              style={{ boxShadow: '6px 6px 0 #E10600' }}
            >
              <ul>
                {(['top', ...SECTIONS] as const).map((id, i) => (
                  <li key={id} className="border-b border-ink/20">
                    <a
                      href={`#${id}`}
                      onClick={(e) => {
                        e.preventDefault()
                        go(id)
                      }}
                      className="group/item flex items-baseline gap-3 px-4 py-2.5 transition-colors hover:bg-blood hover:text-bone"
                    >
                      <span className="label text-blood group-hover/item:text-bone">{String(i).padStart(2, '0')}</span>
                      <span className="font-display text-xl font-black leading-none [font-variant-ligatures:none]">
                        {id === 'top' ? t.nav.top : t.nav.items[id]}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
              <div className="p-3">
                <SimpleToggle className="w-full" />
              </div>
            </nav>
          )}
        </div>
        <motion.button
          type="button"
          onClick={toggle}
          whileHover={{ y: -2 }}
          whileTap={{ scale: 0.92 }}
          className="label rounded-full border border-ink bg-ink px-3 py-2 text-bone"
          aria-label={t.header.lang === 'EN' ? 'Switch to English' : 'Cambiar a español'}
        >
          {t.header.lang}
        </motion.button>
        <motion.button
          type="button"
          onClick={() => jumpTo('contacto')}
          whileHover={{ y: -2, boxShadow: '3px 3px 0 #0A0A0A' }}
          whileTap={{ scale: 0.95 }}
          className="label hidden rounded-full border border-ink bg-bone px-5 py-2 text-ink sm:block"
        >
          {t.header.contact}
        </motion.button>
      </div>
    </header>
  )
}
