import { useRef } from 'react'
import { PlateFigure } from '../components/art/PlateFigures'
import { AREAS, EXTRAS } from '../data/stack'
import { gsap, MEDIA, useGSAP, type MediaConditions } from '../lib/gsap'
import { useI18n } from '../lib/i18n'

/**
 * Escena 3 — Stack como lámina de enciclopedia grabada: herramientas agrupadas por área,
 * numeradas, con para qué las uso y dónde aparecen. Entrada: el marco se traza y las
 * entradas se revelan con un wipe horizontal.
 */
// bordes/paddings por posición: 1 col (móvil) · 2 cols (md) · 4 cols (xl)
const AREA_EDGES = [
  'md:pl-0 xl:pl-0',
  'border-t border-ink md:border-t-0 md:border-l md:pr-0 xl:pr-5',
  'border-t border-ink md:pl-0 xl:border-t-0 xl:border-l xl:pl-5',
  'border-t border-ink md:border-l xl:border-t-0 md:pr-0',
]

export function StackCatalog() {
  const { t, lang } = useI18n()
  const section = useRef<HTMLElement>(null)
  let n = 0

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(
        MEDIA,
        (ctx) => {
          const c = ctx.conditions as MediaConditions
          if (c.reduced) return
          gsap.from('.plate-rule', {
            scaleX: 0,
            transformOrigin: 'left center',
            duration: 1.1,
            ease: 'power3.inOut',
            stagger: 0.08,
            scrollTrigger: { trigger: '.plate', start: 'top 75%' },
          })
          gsap.utils.toArray<HTMLElement>('.plate-area').forEach((area) => {
            const st = { trigger: area, start: 'top 80%' }
            gsap.from(area.querySelector('.plate-fig'), { opacity: 0, y: 24, duration: 0.8, ease: 'power3.out', scrollTrigger: st })
            gsap.fromTo(
              area.querySelectorAll('.plate-item'),
              { clipPath: 'inset(0 100% 0 0)' },
              { clipPath: 'inset(0 0% 0 0)', duration: 0.7, ease: 'power3.out', stagger: 0.07, delay: 0.15, scrollTrigger: st },
            )
          })
          gsap.from('.plate-extra', { opacity: 0, y: 20, duration: 0.7, ease: 'power3.out', stagger: 0.1, scrollTrigger: { trigger: '.plate-extra', start: 'top 85%' } })
          if (c.full) {
            // parallax por capas: papel 0.3x, lámina 1x
            gsap.fromTo(
              '.plate-paper',
              { yPercent: -8 },
              { yPercent: 8, ease: 'none', scrollTrigger: { trigger: section.current, start: 'top bottom', end: 'bottom top', scrub: true } },
            )
          }
        },
        section.current!,
      )
      return () => mm.revert()
    },
    { scope: section },
  )

  return (
    <section ref={section} id="stack" className="relative overflow-hidden bg-bone px-3 py-20 text-ink md:px-10 md:py-28" aria-labelledby="stack-title">
      <div aria-hidden="true" className="plate-paper hatch-ink pointer-events-none absolute inset-x-0 -inset-y-[10%] opacity-[0.06]" />

      <div className="plate relative mx-auto max-w-[1400px] border-[3px] border-ink bg-bone p-1.5 shadow-[10px_10px_0_#E10600]">
        <div className="border border-ink px-4 py-6 md:px-8 md:py-8">
          {/* cabecera de la lámina */}
          <header className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="label text-blood">{t.stack.kicker}</p>
              <h2 id="stack-title" className="display mt-1 text-6xl md:text-8xl">
                {t.stack.title}
              </h2>
            </div>
            <div className="max-w-sm md:text-right">
              <p className="font-display text-lg italic leading-snug [font-variant-ligatures:none]">{t.stack.caption}</p>
              <ul className="mt-3 flex flex-wrap gap-x-4 gap-y-1 md:justify-end">
                {AREAS.map((a) => (
                  <li key={a.id} className="label flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full border border-ink" style={{ background: a.color }} />
                    {a.title[lang]}
                  </li>
                ))}
              </ul>
            </div>
          </header>

          <div className="plate-rule mt-6 h-[3px] bg-ink" />
          <div className="plate-rule mt-[3px] h-px bg-ink" />

          {/* áreas */}
          <div className="grid md:grid-cols-2 xl:grid-cols-4">
            {AREAS.map((area, ai) => (
              <article
                key={area.id}
                className={`plate-area flex flex-col py-6 md:px-5 ${AREA_EDGES[ai]}`}
              >
                <figure className="plate-fig">
                  <div className="h-28 border border-ink bg-bone p-2">
                    <PlateFigure area={area} />
                  </div>
                  <figcaption className="mt-2 flex items-baseline justify-between">
                    <h3 className="font-display text-2xl font-black leading-none">{area.title[lang]}</h3>
                    <span className="font-display text-sm italic opacity-70 [font-variant-ligatures:none]">fig. {area.fig}</span>
                  </figcaption>
                </figure>

                <ol className="mt-4">
                  {area.items.map((tech) => {
                    n += 1
                    return (
                      <li key={tech.name} className="plate-item group grid grid-cols-[2.2rem_1fr] gap-x-1 border-t border-ink/25 py-2.5">
                        <span className="pt-1 font-mono text-xs font-bold opacity-60">{String(n).padStart(2, '0')}</span>
                        <div>
                          <p className="relative inline-flex items-center gap-2 font-display text-xl font-black leading-tight transition-colors group-hover:text-blood">
                            <span className="h-2.5 w-2.5 shrink-0 rounded-full border border-ink transition-transform group-hover:scale-150" style={{ background: area.color }} />
                            {tech.name}
                            <span className="absolute -bottom-0.5 left-0 h-[2px] w-full origin-left scale-x-0 bg-blood transition-transform duration-300 group-hover:scale-x-100" />
                          </p>
                          <p className="mt-0.5 text-sm leading-snug">{tech.desc[lang]}</p>
                          {tech.seen && (
                            <p className="label mt-1 opacity-60">
                              {t.stack.seen}: {tech.seen.join(' · ')}
                            </p>
                          )}
                        </div>
                      </li>
                    )
                  })}
                </ol>
              </article>
            ))}
          </div>

          {/* ficha: lenguajes, herramientas e idiomas */}
          <div className="plate-rule h-px bg-ink" />
          <div className="grid gap-6 py-6 md:grid-cols-3 md:gap-0">
            {EXTRAS.map((x, i) => (
              <div key={x.id} className={`plate-extra ${i ? 'md:border-l md:border-ink md:pl-5' : ''} md:pr-5`}>
                <h3 className="font-display text-xl font-black leading-none [font-variant-ligatures:none]">{x.title[lang]}</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {x.items.map((it) => (
                    <li key={it.es} className="label rounded-full border border-ink px-2.5 py-1">
                      {it[lang]}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>

          <div className="plate-rule h-px bg-ink" />
          <p className="label mt-3 flex justify-between opacity-70">
            <span>{t.stack.footer}</span>
            <span>La Serena · 2026</span>
          </p>
        </div>
      </div>
    </section>
  )
}
