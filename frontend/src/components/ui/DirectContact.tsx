import { useState } from 'react'
import { EMAIL, PHONE_DISPLAY, PHONE_TEL } from '../../data/contact'
import { useI18n } from '../../lib/i18n'

/** Email y teléfono a la vista, con enlace directo y botón para copiar. */
export function DirectContact() {
  const { t } = useI18n()
  const items = [
    { key: 'email', label: t.contact.emailLabel, value: EMAIL, href: `mailto:${EMAIL}`, icon: <MailIcon /> },
    { key: 'phone', label: t.contact.phoneLabel, value: PHONE_DISPLAY, href: `tel:${PHONE_TEL}`, icon: <PhoneIcon /> },
  ]
  return (
    <div className="px-4 pb-10 md:px-10">
      <p className="label mx-auto mb-4 flex max-w-3xl items-center gap-3 text-bone/70">
        <span className="h-px w-10 bg-blood" />
        {t.contact.direct}
      </p>
      <ul className="mx-auto grid max-w-3xl gap-4 md:grid-cols-[1.35fr_1fr]">
        {items.map((it) => (
          <li key={it.key} className="flex border-[3px] border-bone bg-ink text-bone shadow-[6px_6px_0_#E10600]">
            <a href={it.href} className="group flex min-w-0 flex-1 items-center gap-3 p-4 transition-colors hover:bg-blood">
              <span className="shrink-0 text-blood transition-colors group-hover:text-bone">{it.icon}</span>
              <span className="min-w-0">
                <span className="label block text-bone/60 group-hover:text-bone/90">{it.label}</span>
                <span className="block truncate text-lg font-medium">{it.value}</span>
              </span>
            </a>
            <CopyButton value={it.value} />
          </li>
        ))}
      </ul>
    </div>
  )
}

function CopyButton({ value }: { value: string }) {
  const { t } = useI18n()
  const [done, setDone] = useState(false)
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value)
      setDone(true)
      setTimeout(() => setDone(false), 1800)
    } catch {
      /* sin permiso de portapapeles: queda el enlace */
    }
  }
  return (
    <button
      type="button"
      onClick={copy}
      aria-label={`${t.contact.copy}: ${value}`}
      title={done ? t.contact.copied : t.contact.copy}
      className={`flex w-14 shrink-0 items-center justify-center border-l-[3px] border-bone transition-colors ${done ? 'bg-acid text-ink' : 'hover:bg-bone hover:text-ink'}`}
    >
      <span className="sr-only" aria-live="polite">
        {done ? t.contact.copied : ''}
      </span>
      {done ? (
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="3">
          <path d="M4 12.5l5 5L20 6.5" />
        </svg>
      ) : (
        <svg aria-hidden="true" viewBox="0 0 24 24" className="h-6 w-6" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinejoin="round">
          <rect x="8" y="8" width="12" height="13" />
          <path d="M5 16V3.5h11" />
        </svg>
      )}
    </button>
  )
}

const MailIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round">
    <rect x="2.5" y="5" width="19" height="14" />
    <path d="M3 6l9 7 9-7" />
  </svg>
)

const PhoneIcon = () => (
  <svg aria-hidden="true" viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinejoin="round">
    <rect x="6" y="2.5" width="12" height="19" rx="2" />
    <path d="M10 18.5h4" />
  </svg>
)
