import { AnimatePresence, motion } from 'framer-motion'
import { useRef, useState, type FormEvent, type ReactNode } from 'react'
import { InkArrowUp } from '../components/art/InkArrow'
import { DirectContact } from '../components/ui/DirectContact'
import { EMAIL } from '../data/contact'
import { sendContact } from '../lib/api'
import { gsap, MEDIA, useGSAP, type MediaConditions } from '../lib/gsap'
import { useI18n } from '../lib/i18n'
import { jumpToTop } from '../lib/lenis'

/**
 * Escena final — Contacto. Fondo negro; al entrar en pantalla "HABLEMOS" se carga
 * desde una erosión fuerte (filter url(#erosion-anim), feDisplacementMap 140 → 4)
 * hasta quedar en la serif desgastada. Formulario mínimo → FastAPI → Supabase.
 */
export function ContactSection() {
  const { t } = useI18n()
  const section = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const disp = document.getElementById('erosion-anim-disp')
      const mm = gsap.matchMedia()
      mm.add(
        MEDIA,
        (ctx) => {
          const c = ctx.conditions as MediaConditions
          if (c.reduced) {
            disp?.setAttribute('scale', '4')
            return
          }
          const ero = { s: 140 }
          disp?.setAttribute('scale', '140')
          gsap
            .timeline({ scrollTrigger: { trigger: '.contact-stage', start: 'top 65%', toggleActions: 'play none none reverse' } })
            .fromTo('.contact-title', { opacity: 0, scale: 1.08 }, { opacity: 1, scale: 1, duration: 1.4, ease: 'power2.out' }, 0)
            .to(ero, { s: 4, duration: 2, ease: 'power3.out', onUpdate: () => disp?.setAttribute('scale', ero.s.toFixed(1)) }, 0)
            .fromTo('.contact-lede', { opacity: 0, y: 24 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out' }, 0.9)
        },
        section.current!,
      )
      return () => mm.revert()
    },
    { scope: section },
  )

  return (
    <section ref={section} id="contacto" className="relative bg-ink text-bone" aria-labelledby="contact-title">
      <div className="contact-stage hatch-bone relative flex min-h-[90svh] flex-col items-center justify-center overflow-hidden px-4 py-24 text-center">
        <p className="label contact-lede mb-4 bg-blood px-2 py-1 text-bone">{t.contact.kicker}</p>
        <h2
          id="contact-title"
          className="contact-title font-display text-[15vw] font-black leading-[0.8] tracking-tight text-blood md:text-[16vw]"
          style={{ filter: 'url(#erosion-anim)' }}
        >
          {t.contact.title}
        </h2>
        <p className="contact-lede mt-8 max-w-md text-base font-medium text-bone/85 md:text-lg">{t.contact.body}</p>
      </div>

      <DirectContact />
      <ContactForm />

      {/* volver al inicio: salta con cortina en vez de recorrer todas las escenas */}
      <div className="flex justify-center px-4 pb-16 pt-4">
        <button
          type="button"
          onClick={jumpToTop}
          data-cursor="↑"
          className="group flex items-center gap-4 border-[3px] border-bone bg-ink px-6 py-4 text-bone shadow-[6px_6px_0_#E10600] transition-[translate,box-shadow,background-color,color] duration-200 hover:-translate-y-1 hover:bg-blood hover:shadow-[9px_9px_0_#F4F1EA] active:translate-y-0.5 active:shadow-[3px_3px_0_#E10600]"
        >
          <InkArrowUp className="h-8 w-auto transition-transform duration-200 group-hover:-translate-y-1" />
          <span className="label-lg">{t.contact.backToTop}</span>
        </button>
      </div>

      <footer className="flex flex-col items-start justify-between gap-3 border-t border-bone/20 px-4 py-6 text-bone md:flex-row md:items-center md:px-10">
        <p className="label">© 2026 Brandon “Brax” Muñoz Bugueño</p>
        <a href="https://github.com/Brax05" target="_blank" rel="noreferrer" className="label-lg border-b border-bone hover:text-blood">
          GitHub / Brax05 ↗
        </a>
        <a href={`mailto:${EMAIL}`} className="label-lg border-b border-bone hover:text-blood">
          {EMAIL}
        </a>
        <p className="label text-bone/60">{t.contact.footer}</p>
      </footer>
    </section>
  )
}

type Status = { kind: 'idle' | 'sending' | 'ok' | 'error'; msg?: string }
type Errors = Partial<Record<'name' | 'email' | 'message', string>>

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

function ContactForm() {
  const { t } = useI18n()
  const [status, setStatus] = useState<Status>({ kind: 'idle' })
  const [errors, setErrors] = useState<Errors>({})

  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const data = Object.fromEntries(new FormData(form)) as Record<string, string>
    const next: Errors = {}
    if (!data.name?.trim()) next.name = t.contact.required
    if (!data.email?.trim()) next.email = t.contact.required
    else if (!EMAIL_RE.test(data.email.trim())) next.email = t.contact.invalidEmail
    if ((data.message?.trim().length ?? 0) < 10) next.message = t.contact.shortMessage
    setErrors(next)
    if (Object.keys(next).length) return

    setStatus({ kind: 'sending' })
    const res = await sendContact({ name: data.name.trim(), email: data.email.trim(), message: data.message.trim(), website: data.website ?? '' })
    if (res.ok) {
      form.reset()
      setStatus({ kind: 'ok', msg: t.contact.ok })
    } else if (res.status === 429) setStatus({ kind: 'error', msg: t.contact.rate })
    else if (res.status === 0 && res.detail === 'API no configurada') setStatus({ kind: 'error', msg: t.contact.noApi })
    else setStatus({ kind: 'error', msg: `${t.contact.error}: ${res.detail}` })
  }

  const field = 'w-full border-0 border-b-[3px] border-ink bg-transparent px-0 py-2 text-lg text-ink placeholder:text-ink/40 focus:border-blood focus:outline-none focus:ring-0'

  return (
    <div className="px-4 pb-20 pt-4 md:px-10">
      <form noValidate onSubmit={onSubmit} className="note mx-auto grid max-w-3xl gap-6 p-6 md:grid-cols-2 md:p-10" style={{ boxShadow: '8px 8px 0 #E10600' }}>
        {/* honeypot: los humanos no lo ven */}
        <label className="absolute -left-[9999px]" aria-hidden="true">
          Website
          <input name="website" tabIndex={-1} autoComplete="off" />
        </label>
        <Field label={t.contact.name} error={errors.name}>
          <input name="name" autoComplete="name" maxLength={80} className={field} aria-invalid={!!errors.name} />
        </Field>
        <Field label={t.contact.email} error={errors.email}>
          <input name="email" type="email" autoComplete="email" maxLength={160} className={field} aria-invalid={!!errors.email} />
        </Field>
        <div className="md:col-span-2">
          <Field label={t.contact.message} error={errors.message}>
            <textarea name="message" rows={4} maxLength={2000} className={`${field} resize-none`} aria-invalid={!!errors.message} />
          </Field>
        </div>
        <div className="flex flex-wrap items-center gap-4 md:col-span-2">
          <motion.button
            type="submit"
            disabled={status.kind === 'sending'}
            whileHover={{ y: -3, boxShadow: '4px 4px 0 #0A0A0A' }}
            whileTap={{ scale: 0.95 }}
            className="label-lg rounded-full border-2 border-ink bg-bone px-8 py-3 text-ink disabled:opacity-50"
          >
            {status.kind === 'sending' ? t.contact.sending : `${t.contact.send} →`}
          </motion.button>
          <AnimatePresence mode="wait">
            {status.msg && (
              <motion.p
                key={status.msg}
                role="status"
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0 }}
                className={`text-sm font-medium ${status.kind === 'ok' ? 'text-[#1a8f45]' : 'text-blood'}`}
              >
                {status.msg}
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </form>
    </div>
  )
}

function Field({ label, error, children }: { label: string; error?: string; children: ReactNode }) {
  return (
    <label className="block">
      <span className="label text-ink/70">{label}</span>
      {children}
      {error && <span className="label mt-1 block text-blood">{error}</span>}
    </label>
  )
}
