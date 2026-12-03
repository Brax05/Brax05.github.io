import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'
import { ProjectArt } from '../components/art/ProjectArt'
import { LineWipe } from '../components/ui/LineWipe'
import { FALLBACK_PROJECTS, isStoreUrl, projectHref, type Project } from '../data/projects'
import { techColor } from '../data/stack'
import { fetchProjects } from '../lib/api'
import { gsap, MEDIA, ScrollTrigger, useGSAP, type MediaConditions } from '../lib/gsap'
import { useI18n } from '../lib/i18n'

/**
 * Escena 4 — Proyectos. Viñetas de manga en scroll horizontal pinneado.
 * Cada panel entra con un wipe de líneas. Datos desde FastAPI → Supabase (con respaldo local).
 */
export function ProjectsPanels() {
  const { t, lang } = useI18n()
  const section = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [projects, setProjects] = useState<Project[]>(FALLBACK_PROJECTS)

  useEffect(() => {
    const ac = new AbortController()
    fetchProjects(ac.signal)
      .then((p) => {
        // sin API llega el mismo respaldo: no recrear el pin
        if (p !== FALLBACK_PROJECTS) setProjects([...p].sort((a, b) => a.order - b.order))
      })
      .catch(() => {})
    return () => ac.abort()
  }, [])

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(
        MEDIA,
        (ctx) => {
          const c = ctx.conditions as MediaConditions
          const panels = gsap.utils.toArray<HTMLElement>('.project-panel')
          if (c.reduced) {
            gsap.set('.line-wipe span', { scaleY: 0 })
            return
          }
          if (c.mobile) {
            panels.forEach((p) =>
              gsap.to(p.querySelectorAll('.line-wipe span'), {
                scaleY: 0,
                stagger: { each: 0.02, from: 'center' },
                duration: 0.6,
                ease: 'power2.inOut',
                scrollTrigger: { trigger: p, start: 'top 80%' },
              }),
            )
            return
          }
          const el = track.current!
          const distance = () => el.scrollWidth - innerWidth
          const scroll = gsap.to(el, {
            x: () => -distance(),
            ease: 'none',
            scrollTrigger: {
              trigger: section.current,
              start: 'top top',
              end: () => `+=${distance()}`,
              pin: true,
              scrub: 0.4,
              invalidateOnRefresh: true,
              anticipatePin: 1,
            },
          })
          // parallax por capas dentro del scroll horizontal
          gsap.fromTo('.projects-bg', { xPercent: 0 }, { xPercent: -18, ease: 'none', scrollTrigger: { trigger: section.current, start: 'top top', end: () => `+=${distance()}`, scrub: true } })
          panels.forEach((p) => {
            gsap.to(p.querySelectorAll('.line-wipe span'), {
              scaleY: 0,
              stagger: { each: 0.015, from: 'center' },
              ease: 'power2.inOut',
              scrollTrigger: { trigger: p, containerAnimation: scroll, start: 'left 92%', end: 'left 45%', scrub: true },
            })
            const art = p.querySelector('.panel-art')
            if (art)
              gsap.fromTo(art, { xPercent: -6 }, { xPercent: 6, ease: 'none', scrollTrigger: { trigger: p, containerAnimation: scroll, start: 'left right', end: 'right left', scrub: true } })
          })
        },
        section.current!,
      )
      return () => mm.revert()
    },
    { scope: section, dependencies: [projects], revertOnUpdate: true },
  )

  // El pin horizontal se recrea al llegar datos: reordenar para que QA y Contacto
  // recalculen su inicio DESPUÉS de este pin.
  useEffect(() => {
    ScrollTrigger.sort()
    ScrollTrigger.refresh()
  }, [projects])

  return (
    <section ref={section} id="proyectos" className="relative overflow-hidden bg-ink md:motion-safe:h-screen" aria-labelledby="projects-title">
      <div aria-hidden="true" className="projects-bg hatch-bone pointer-events-none absolute inset-y-0 left-0 w-[140%]" />
      <div
        ref={track}
        className="projects-track relative flex flex-col gap-10 px-4 py-24 md:motion-safe:h-full md:motion-safe:w-max md:motion-safe:flex-row md:motion-safe:items-center md:motion-safe:gap-[4vw] md:motion-safe:px-[6vw] md:motion-safe:py-0"
      >
        {/* portada */}
        <header className="shrink-0 md:motion-safe:w-[42vw]">
          <p className="label text-bone/70">{t.projects.kicker}</p>
          <h2 id="projects-title" className="display mt-2 text-[17vw] text-blood md:text-[6.4vw]">
            {t.projects.title}
          </h2>
          <p className="mt-4 max-w-sm text-bone/85">{t.projects.intro}</p>
          <p className="label mt-8 hidden text-bone/60 md:motion-safe:block">{t.projects.drag} →</p>
        </header>

        {projects.map((p, i) => {
          const href = projectHref(p)
          const store = isStoreUrl(p.demo_url)
          const cta = p.demo_url ? (store ? t.projects.openStore : t.projects.openDemo) : t.projects.openRepo
          return (
          <article
            key={p.id}
            className="project-panel group relative grid shrink-0 overflow-hidden border-[5px] border-ink bg-bone text-ink shadow-[10px_10px_0_#E10600] transition-[translate,box-shadow] duration-300 hover:-translate-y-2 hover:shadow-[16px_16px_0_#E10600] md:motion-safe:h-[74vh] md:motion-safe:w-[64vw] md:grid-cols-[1.15fr_1fr]"
            style={{ rotate: `${i % 2 ? 0.5 : -0.6}deg` }}
          >
            {/* toda la viñeta es un link: demo desplegada si existe; si no, GitHub */}
            {href && (
              <a href={href} target="_blank" rel="noreferrer" data-cursor={cta} aria-label={`${p.title} — ${cta}`} className="absolute inset-0 z-10" />
            )}
            <div className="hatch-ink relative aspect-[4/3] overflow-hidden border-b-[5px] border-ink bg-bone md:aspect-auto md:border-b-0 md:border-r-[5px]">
              <div className="panel-art absolute -inset-x-[8%] inset-y-0">
                <ProjectArt slug={p.slug} imageUrl={p.image_url} title={p.title} />
              </div>
              <span className="label absolute left-0 top-0 bg-ink px-2 py-1 text-bone">Nº {String(i + 1).padStart(2, '0')}</span>
            </div>
            <div className="flex flex-col justify-between gap-6 p-5 md:p-8">
              <div>
                <h3 className="display text-4xl transition-colors group-hover:text-blood md:text-[clamp(2.2rem,4.2vw,4.5rem)]">{p.title}</h3>
                <p className="mt-4 text-sm leading-relaxed md:text-base">{(lang === 'en' && p.description_en) || p.description}</p>
              </div>
              <div>
                <ul className="flex flex-wrap gap-2" aria-label="Stack">
                  {p.stack.map((s) => (
                    <motion.li key={s} whileHover={{ y: -3 }} className="label flex items-center gap-1.5 rounded-full border border-ink px-2.5 py-1">
                      <span className="h-2 w-2 rounded-full border border-ink" style={{ background: techColor(s) }} />
                      {s}
                    </motion.li>
                  ))}
                </ul>
                {(p.repo_url || p.demo_url) && (
                  <div className="relative z-30 mt-5 flex gap-4">
                    {p.repo_url && (
                      <a href={p.repo_url} target="_blank" rel="noreferrer" className="label-lg border-b-2 border-ink hover:text-blood">
                        {t.projects.repo} ↗
                      </a>
                    )}
                    {p.demo_url && (
                      <a href={p.demo_url} target="_blank" rel="noreferrer" className="label-lg border-b-2 border-ink hover:text-blood">
                        {store ? t.projects.store : t.projects.demo} ↗
                      </a>
                    )}
                  </div>
                )}
              </div>
            </div>
            <LineWipe />
          </article>
          )
        })}
        <div aria-hidden="true" className="hidden shrink-0 md:motion-safe:block md:motion-safe:w-[6vw]" />
      </div>
    </section>
  )
}
