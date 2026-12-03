import { useRef } from 'react'
import { LENS, Magnifier } from '../components/art/Magnifier'
import { SpeedLines } from '../components/art/SpeedLines'
import { NoteCard } from '../components/ui/NoteCard'
import { gsap, MEDIA, useGSAP, type MediaConditions } from '../lib/gsap'
import { useI18n } from '../lib/i18n'

const CODE = `import { test, expect } from '@playwright/test'

test('contacto rechaza un email inválido', async ({ page }) => {
  await page.goto('/')
  await page.getByLabel('Email').fill('brax@@tinta')
  await page.getByRole('button', { name: 'Enviar' }).click()
  const form = page.locator('form')
  await expect(form.getByText('Email inválido')).toBeVisible()
})

test('/projects usa respaldo si la API cae', async ({ page }) => {
  await page.route('**/projects', (r) => r.abort())
  await page.goto('/')
  await expect(page.getByText('Microverse')).toBeVisible()
})`.split('\n')

const CASES = [
  { id: 'TC-01', es: 'Email inválido bloquea el envío', en: 'Invalid email blocks submit', tool: 'Playwright' },
  { id: 'TC-02', es: '/projects cae a datos locales', en: '/projects falls back to local data', tool: 'Playwright' },
  { id: 'TC-03', es: '4º envío en 10 min → 429', en: '4th submit in 10 min → 429', tool: 'Pytest' },
  { id: 'TC-04', es: 'Honeypot descarta bots sin guardar', en: 'Honeypot drops bots silently', tool: 'Pytest' },
]

const LENS_SIZE = 210

/**
 * Escena 5 — QA / Testing. Entrada con líneas de velocidad que se cortan en diagonal;
 * luego una lupa recorre el código y los casos de prueba se marcan en verde.
 */
export function QAInspect() {
  const { t, lang } = useI18n()
  const section = useRef<HTMLElement>(null)
  const card = useRef<HTMLDivElement>(null)
  const zoom = useRef<HTMLDivElement>(null)
  const lens = useRef<HTMLDivElement>(null)
  const codeWrap = useRef<HTMLDivElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(
        MEDIA,
        (ctx) => {
          const c = ctx.conditions as MediaConditions
          const cardEl = card.current!
          const lensR = LENS.r * LENS_SIZE
          // coordenadas relativas a la tarjeta; la copia ampliada vive dentro de codeWrap
          const rel = (el: Element) => {
            const a = el.getBoundingClientRect()
            const b = cardEl.getBoundingClientRect()
            return { x: a.left - b.left, y: a.top - b.top, h: a.height }
          }
          const off = rel(codeWrap.current!)
          const place = (x: number, y: number) => {
            gsap.set(lens.current, { x: x - LENS.cx * LENS_SIZE, y: y - LENS.cy * LENS_SIZE })
            const z = zoom.current!
            const zx = x - off.x
            const zy = y - off.y
            z.style.transformOrigin = `${zx}px ${zy}px`
            z.style.clipPath = `circle(${lensR / 1.7}px at ${zx}px ${zy}px)`
          }

          if (!c.full) {
            gsap.set('.qa-cut', { autoAlpha: 0 })
            gsap.set(['.qa-mark', '.qa-green'], { opacity: 1 })
            place(cardEl.clientWidth * 0.7, cardEl.clientHeight * 0.3)
            if (c.mobile) gsap.from('.qa-row', { x: -20, opacity: 0, stagger: 0.1, scrollTrigger: { trigger: '.qa-table', start: 'top 80%' } })
            return
          }

          const lines = gsap.utils.toArray<HTMLElement>('.qa-line')
          const zlines = gsap.utils.toArray<HTMLElement>('.qa-zline')
          const STOPS = [4, 5, 7, 11, 13]
          const targets = STOPS.map((i) => lines[i])
          const pos = { x: 0, y: 0 }
          const toPos = (el: HTMLElement) => {
            const r = rel(el)
            return { x: Math.min(r.x + 300, cardEl.clientWidth - 70), y: r.y + r.h / 2 }
          }
          Object.assign(pos, toPos(lines[1]))
          place(pos.x, pos.y)

          const tl = gsap.timeline({
            defaults: { ease: 'none' },
            scrollTrigger: { trigger: section.current, start: 'top top', end: '+=240%', scrub: 0.4, pin: true, anticipatePin: 1 },
          })
          // impacto: líneas de velocidad + título
          tl.fromTo('.qa-speed', { scale: 1.5, rotation: 4 }, { scale: 1, rotation: 0, duration: 0.14, ease: 'power3.out' }, 0)
            .fromTo('.qa-cut-title', { scale: 1.8, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.1, ease: 'power4.out' }, 0.02)
            // corte diagonal: las dos mitades salen en direcciones opuestas
            .to('.qa-slash', { scaleX: 1, duration: 0.04 }, 0.18)
            .to('.qa-cut-a', { yPercent: -110, xPercent: -6, duration: 0.12, ease: 'power3.in' }, 0.22)
            .to('.qa-cut-b', { yPercent: 110, xPercent: 6, duration: 0.12, ease: 'power3.in' }, 0.22)
            .to('.qa-slash', { opacity: 0, duration: 0.03 }, 0.24)
            .from('.qa-side > *', { x: 60, opacity: 0, stagger: 0.03, duration: 0.08 }, 0.3)
          // la lupa recorre el código; cada parada marca un caso en verde
          targets.forEach((el, i) => {
            const at = 0.36 + i * 0.11
            const p = toPos(el)
            tl.to(pos, { x: p.x, y: p.y, duration: 0.09, ease: 'power2.inOut', onUpdate: () => place(pos.x, pos.y) }, at)
            const z = zlines[STOPS[i]]
            tl.fromTo([el, z], { backgroundColor: 'rgba(225,6,0,0)' }, { backgroundColor: 'rgba(225,6,0,0.18)', duration: 0.03 }, at + 0.06)
            tl.to([el.querySelector('.qa-mark'), z?.querySelector('.qa-mark')], { opacity: 1, duration: 0.02 }, at + 0.08)
            const row = cardEl.ownerDocument.querySelectorAll('.qa-row')[i]
            if (row) tl.fromTo(row.querySelector('.qa-state'), { opacity: 0, scale: 2 }, { opacity: 1, scale: 1, duration: 0.03 }, at + 0.08)
          })
          tl.fromTo('.qa-green', { scale: 2.4, opacity: 0, rotation: -18 }, { scale: 1, opacity: 1, rotation: -8, duration: 0.05, ease: 'back.out(3)' }, 0.93)
        },
        section.current!,
      )
      return () => mm.revert()
    },
    { scope: section },
  )

  const codeBlock = (zoomed: boolean) => (
    <pre className="font-mono text-[11px] leading-[1.75] md:text-[13px]">
      {CODE.map((l, i) => (
        <div key={i} className={`${zoomed ? 'qa-zline' : 'qa-line'} relative flex px-4`}>
          <span className="w-8 shrink-0 select-none text-ink/40">{String(i + 1).padStart(2, '0')}</span>
          <code className="whitespace-pre">{l || ' '}</code>
          <span className="qa-mark absolute right-3 font-bold text-[#1a8f45] opacity-0">✓</span>
        </div>
      ))}
    </pre>
  )

  return (
    <section ref={section} id="qa" className="relative overflow-hidden bg-ink md:motion-safe:h-screen" aria-labelledby="qa-title">
      <div className="hatch-bone absolute inset-0" aria-hidden="true" />

      <div className="relative z-0 grid h-full gap-6 px-4 py-24 md:grid-cols-[1.35fr_1fr] md:items-center md:gap-10 md:px-10 md:py-0">
        <div>
          <p className="label text-bone/70">{t.qa.kicker}</p>
          <h2 id="qa-title" className="display mt-1 text-5xl text-bone md:text-7xl">
            {t.qa.title}
          </h2>
          <p className="mt-3 max-w-lg text-sm text-bone/80">{t.qa.body}</p>

          {/* tarjeta de código + lupa */}
          <div ref={card} className="relative mt-6 overflow-hidden border-[3px] border-bone bg-bone text-ink shadow-[8px_8px_0_#E10600]">
            <div className="flex items-center justify-between border-b-2 border-ink bg-ink px-4 py-1.5 text-bone">
              <span className="label">contact.spec.ts</span>
              <span className="label text-acid">playwright</span>
            </div>
            <div ref={codeWrap} className="relative overflow-x-auto py-3 md:overflow-hidden">
              {codeBlock(false)}
              <div ref={zoom} aria-hidden="true" className="pointer-events-none absolute inset-0 hidden bg-bone py-3 md:block" style={{ transform: 'scale(1.7)' }}>
                {codeBlock(true)}
              </div>
            </div>
            <div ref={lens} className="pointer-events-none absolute left-0 top-0 hidden md:block" style={{ width: LENS_SIZE, height: LENS_SIZE }}>
              <Magnifier className="h-full w-full" />
            </div>
          </div>
        </div>

        <aside className="qa-side flex flex-col gap-4 text-ink">
          <NoteCard kicker={t.qa.tools}>
            <ul className="flex flex-wrap gap-2">
              {['Playwright', 'Pytest', 'TypeScript', 'Python'].map((tool) => (
                <li key={tool} className="label flex items-center gap-1.5 rounded-full border border-ink px-2.5 py-1">
                  <span className="h-2 w-2 rounded-full border border-ink" style={{ background: tool === 'Playwright' || tool === 'Pytest' ? '#2FD36B' : '#1FA4E0' }} />
                  {tool}
                </li>
              ))}
            </ul>
          </NoteCard>
          <NoteCard kicker={t.qa.cases} className="qa-table">
            <table className="w-full text-left text-xs">
              <tbody>
                {CASES.map((c) => (
                  <tr key={c.id} className="qa-row border-t border-ink/20 first:border-0">
                    <td className="py-1.5 pr-2 font-mono font-bold">{c.id}</td>
                    <td className="py-1.5 pr-2">{c[lang]}</td>
                    <td className="label py-1.5 pr-2 opacity-60">{c.tool}</td>
                    <td className="py-1.5">
                      <span className="qa-state label inline-block bg-acid px-1.5 text-ink">PASS</span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </NoteCard>
          <NoteCard kicker={t.qa.istqb}>
            <p className="flex items-center gap-2 text-sm">
              <span className="inline-block h-2.5 w-2.5 animate-pulse rounded-full border border-ink bg-yolk" />
              Certified Tester Foundation Level 4.0 — <strong>{t.qa.istqbState}</strong>
            </p>
          </NoteCard>
          <p className="qa-green display self-start border-4 border-acid px-3 py-1 text-3xl text-acid opacity-0">
            {t.qa.allGreen}
          </p>
        </aside>
      </div>

      {/* entrada: corte con líneas de velocidad (dos mitades) */}
      <div className="qa-cut pointer-events-none absolute inset-0 z-10 hidden md:motion-safe:block" aria-hidden="true">
        {(['a', 'b'] as const).map((half) => (
          <div
            key={half}
            className={`qa-cut-${half} absolute inset-0 overflow-hidden bg-bone`}
            style={{ clipPath: half === 'a' ? 'polygon(0 0,100% 0,100% 38%,0 62%)' : 'polygon(0 62%,100% 38%,100% 100%,0 100%)' }}
          >
            <SpeedLines className="qa-speed absolute inset-0 h-full w-full" />
            <p className="qa-cut-title display absolute inset-0 flex items-center justify-center text-[14vw] text-blood">{t.qa.cut}</p>
          </div>
        ))}
        <div className="qa-slash absolute left-[-10%] top-1/2 h-2 w-[120%] origin-left -translate-y-1/2 scale-x-0 bg-ink" style={{ rotate: '-11deg' }} />
      </div>
    </section>
  )
}
