import { motion } from 'framer-motion'
import { useI18n } from '../../lib/i18n'
import { jumpToTop, scrollToId } from '../../lib/lenis'

export function Header() {
  const { t, toggle } = useI18n()
  return (
    <header className="pointer-events-none fixed inset-x-0 top-0 z-[80] flex items-start justify-between p-4 md:p-6">
      <a
        href="#top"
        onClick={(e) => {
          e.preventDefault()
          jumpToTop()
        }}
        className="label pointer-events-auto bg-ink px-2 py-1 text-bone"
      >
        {t.header.brand}
      </a>
      <div className="pointer-events-auto flex items-center gap-2">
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
          onClick={() => scrollToId('contacto')}
          whileHover={{ y: -2, boxShadow: '3px 3px 0 #0A0A0A' }}
          whileTap={{ scale: 0.95 }}
          className="label rounded-full border border-ink bg-bone px-5 py-2 text-ink"
        >
          {t.header.contact}
        </motion.button>
      </div>
    </header>
  )
}
