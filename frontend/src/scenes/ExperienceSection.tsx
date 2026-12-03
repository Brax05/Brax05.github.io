import { useRef } from 'react'
import { EXPERIENCE } from '../data/experience'
import { techColor } from '../data/stack'
import { gsap, MEDIA, useGSAP, type MediaConditions } from '../lib/gsap'
import { useI18n } from '../lib/i18n'

/**
 * Escena — Experiencia. Página roja tramada (como el portal del Hero) con una línea de
 * tiempo de tinta: fecha y lugar a la izquierda, ficha del cargo a la derecha.
 */
export function ExperienceSection() {
  const { t, lang } = useI18n()
  const section = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(
        MEDIA,
        (ctx) => {
          const c = ctx.conditions as MediaConditions
          if (c.reduced) return
          gsap.fromTo(
            '.exp-head > *',
            { clipPath: 'inset(0 100% 0 0)' },
            { clipPath: 'inset(0 0% 0 0)', duration: 0.9, ease: 'power3.out', stagger: 0.1, clearProps: 'clipPath', scrollTrigger: { trigger: section.current, start: 'top 70%' } },
          )
          gsap.from('.exp-line', { scaleY: 0, transformOrigin: 'top center', ease: 'none', scrollTrigger: { trigger: '.exp-list', start: 'top 75%', end: 'bottom 60%', scrub: true } })
          gsap.utils.toArray<HTMLElement>('.exp-entry').forEach((el) => {
            const st = { trigger: el, start: 'top 80%' }
            gsap.from(el.querySelector('.exp-when'), { x: -30, opacity: 0, duration: 0.7, ease: 'power3.out', scrollTrigger: st })
            gsap.fromTo(
              el.querySelector('.exp-card'),
              { clipPath: 'inset(0 0 100% 0)', y: 30 },
              { clipPath: 'inset(0 0 0% 0)', y: 0, duration: 0.9, ease: 'power3.out', delay: 0.1, clearProps: 'clipPath,transform', scrollTrigger: st },
            )
          })
        },
        section.current!,
      )
      return () => mm.revert()
    },
    { scope: section },
  )

  return (
    <section ref={section} id="experiencia" className="hatch-red relative overflow-hidden bg-blood px-4 py-24 text-ink md:px-10 md:py-32" aria-labelledby="exp-title">
      <div className="relative mx-auto max-w-[1400px]">
        <header className="exp-head mb-14 md:mb-20">
          <p className="label inline-block bg-ink px-2 py-1 text-bone">{t.experience.kicker}</p>
          <h2 id="exp-title" className="display mt-3 text-[15vw] text-ink md:text-[8vw] xl:text-[min(7vw,130px)]">
            {t.experience.title}
          </h2>
        </header>

        <ol className="exp-list relative">
          {/* línea de tiempo */}
          <span aria-hidden="true" className="exp-line absolute bottom-0 left-[7px] top-2 w-[3px] bg-ink md:left-[calc(15rem+7px)]" />
          {EXPERIENCE.map((job) => (
            <li key={job.id} className="exp-entry relative grid gap-4 pb-14 pl-8 last:pb-0 md:grid-cols-[15rem_1fr] md:gap-10 md:pl-0">
              <span aria-hidden="true" className="absolute left-0 top-2 h-[17px] w-[17px] rounded-full border-[3px] border-ink bg-bone md:left-[15rem]" />
              <div className="exp-when md:pr-8 md:text-right">
                <p className="font-display text-2xl font-black leading-tight text-bone [font-variant-ligatures:none] md:text-3xl">{job.period[lang]}</p>
                <p className="label mt-2">{job.org}</p>
                <p className="label opacity-70">{job.place}</p>
              </div>
              <article className="exp-card border-[3px] border-ink bg-bone p-5 shadow-[8px_8px_0_#0A0A0A] md:ml-6 md:p-7" aria-label={`${job.role[lang]} — ${job.org}`}>
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <h3 className="font-display text-2xl font-black leading-tight [font-variant-ligatures:none] md:text-3xl">{job.role[lang]}</h3>
                  {job.kind && <span className="label shrink-0 bg-ink px-2 py-1 text-bone">{job.kind[lang]}</span>}
                </div>
                <ul className="mt-5 flex flex-col gap-3">
                  {job.points.map((pt) => (
                    <li key={pt.es} className="flex gap-3 leading-relaxed">
                      <span aria-hidden="true" className="mt-2 h-2.5 w-2.5 shrink-0 bg-blood" />
                      <span>{pt[lang]}</span>
                    </li>
                  ))}
                </ul>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-ink/25 pt-4">
                  <ul className="flex flex-wrap gap-2" aria-label="Stack">
                    {job.tags.map((tag) => (
                      <li key={tag} className="label flex items-center gap-1.5 rounded-full border border-ink px-2.5 py-1">
                        <span className="h-2 w-2 rounded-full border border-ink" style={{ background: techColor(tag) }} />
                        {tag}
                      </li>
                    ))}
                  </ul>
                  {job.link && (
                    <a href={job.link.href} target="_blank" rel="noreferrer" className="label-lg border-b-2 border-ink hover:text-blood">
                      {job.link.label[lang]} ↗
                    </a>
                  )}
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  )
}
