import { useRef } from 'react'
import portrait from '../assets/brax.webp'
import { AboutBlocks } from '../components/ui/AboutBlocks'
import { gsap, MEDIA, useGSAP, type MediaConditions } from '../lib/gsap'
import { useI18n } from '../lib/i18n'

/**
 * Escena 2 — Sobre mí. Sigue al negro en que termina el Hero: título grande en
 * serif erosionada + texto corto. Entrada con wipe horizontal.
 */
export function AboutSection() {
  const { t } = useI18n()
  const section = useRef<HTMLElement>(null)

  useGSAP(
    () => {
      const mm = gsap.matchMedia()
      mm.add(
        MEDIA,
        (ctx) => {
          const c = ctx.conditions as MediaConditions
          if (c.reduced) return
          const st = { trigger: section.current, start: 'top 70%' }
          gsap.fromTo(
            '.about-reveal',
            { clipPath: 'inset(0 100% 0 0)' },
            // clearProps: un clip-path final recortaría las sombras desplazadas de la foto y la nota
            { clipPath: 'inset(0 0% 0 0)', duration: 1, ease: 'power3.out', stagger: 0.12, scrollTrigger: st, clearProps: 'clipPath' },
          )
          gsap.fromTo(
            '.about-card',
            { clipPath: 'inset(0 0 100% 0)', y: 40 },
            {
              clipPath: 'inset(0 0 0% 0)',
              y: 0,
              duration: 0.9,
              ease: 'power3.out',
              stagger: 0.12,
              clearProps: 'clipPath,transform',
              scrollTrigger: { trigger: '.about-cards', start: 'top 80%' },
            },
          )
          if (c.full) {
            gsap.fromTo(
              '.about-texture',
              { yPercent: -10 },
              { yPercent: 10, ease: 'none', scrollTrigger: { trigger: section.current, start: 'top bottom', end: 'bottom top', scrub: true } },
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
    <section ref={section} id="sobre-mi" className="relative overflow-hidden bg-ink px-4 py-24 text-bone md:px-10 md:py-36" aria-labelledby="about-title">
      <div aria-hidden="true" className="about-texture hatch-bone pointer-events-none absolute inset-x-0 -inset-y-[12%]" />
      <div className="relative mx-auto grid max-w-[1680px] gap-10 md:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)] md:items-end xl:gap-14">
        <div>
          <p className="about-reveal label text-blood">{t.about.kicker}</p>
          <h2 id="about-title" className="about-reveal display mt-3 text-[15vw] md:text-[7.4vw] xl:text-[6.6vw] 2xl:text-[min(6.6vw,140px)]">
            {t.about.title}
          </h2>
        </div>
        <div className="flex flex-col gap-6 sm:flex-row sm:items-end md:flex-col md:items-start xl:flex-row xl:items-end">
          {/* retrato con tratamiento de grabado: duotono rojo/negro + tramado; hover = foto original */}
          <figure className="about-reveal group w-44 shrink-0 md:w-52">
            <div className="relative aspect-square overflow-hidden border-[4px] border-bone shadow-[8px_8px_0_#E10600]">
              <img
                src={portrait}
                alt={t.about.portraitAlt}
                width={231}
                height={231}
                loading="lazy"
                decoding="async"
                className="h-full w-full object-cover brightness-[1.45] contrast-[1.3] grayscale transition-[filter] duration-500 group-hover:brightness-100 group-hover:contrast-100 group-hover:grayscale-0"
              />
              <div aria-hidden="true" className="absolute inset-0 bg-blood mix-blend-multiply transition-opacity duration-500 group-hover:opacity-0" />
              <div aria-hidden="true" className="hatch-ink absolute inset-0 opacity-35 mix-blend-multiply transition-opacity duration-500 group-hover:opacity-0" />
            </div>
            <figcaption className="mt-3 flex justify-between font-display text-sm italic text-bone/70 [font-variant-ligatures:none]">
              <span>B. Muñoz</span>
              <span>fig. 1</span>
            </figcaption>
          </figure>
          <div className="about-reveal note w-full max-w-xl p-5 md:p-6 xl:min-w-0 xl:flex-1">
            <p className="text-base leading-relaxed md:text-lg">{t.about.body}</p>
            <p className="label mt-4 opacity-70">↳ {t.about.location}</p>
          </div>
        </div>
      </div>
      <AboutBlocks />
    </section>
  )
}
