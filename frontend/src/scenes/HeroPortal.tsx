import { useLayoutEffect, useRef } from 'react'
import { Colonnade } from '../components/art/Column'
import portrait from '../assets/brax-engraved.webp'
import { NoteCard } from '../components/ui/NoteCard'
import { QuickNav } from '../components/ui/QuickNav'
import { ScrollHint } from '../components/ui/ScrollHint'
import { SimpleToggle } from '../components/ui/SimpleToggle'
import { useLineDissolve } from '../hooks/useLineDissolve'
import { usePortalReveal } from '../hooks/usePortalReveal'
import { gsap } from '../lib/gsap'
import { useI18n } from '../lib/i18n'

const FROM = 18
const CENTER_Y = 58 // % de alto

/**
 * Escena 1 — Hero. Silueta dentro de un círculo rojo enmarcado como portal.
 * Scroll: el círculo crece hasta cubrir la pantalla (02) y luego la escena se
 * disuelve en franjas verticales (03) dejando negro para el pasillo.
 */
export function HeroPortal() {
  const { t } = useI18n()
  const section = useRef<HTMLElement>(null)
  const portal = useRef<HTMLDivElement>(null)
  const sil = useRef<HTMLImageElement>(null)
  const canvas = useRef<HTMLCanvasElement>(null)

  // Radio del portal en px = el mismo que usa circle(18%) → el anillo calza exacto.
  useLayoutEffect(() => {
    const el = section.current
    if (!el) return
    const update = () => {
      const r = (FROM / 100) * Math.sqrt((el.clientWidth ** 2 + el.clientHeight ** 2) / 2)
      el.style.setProperty('--r', `${r}px`)
    }
    update()
    const ro = new ResizeObserver(update)
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const dissolve = useLineDissolve(canvas, {
    stripWidth: 3,
    draw: (ctx, w, h) => {
      ctx.fillStyle = '#E10600'
      ctx.fillRect(0, 0, w, h)
      ctx.fillStyle = 'rgba(122,3,0,0.28)'
      for (let x = 3; x < w; x += 4) ctx.fillRect(x, 0, 1, h)
      const s = sil.current?.getBoundingClientRect()
      const c = canvas.current?.getBoundingClientRect()
      // el retrato grabado (líneas negras con fondo transparente) se dibuja igual que en el DOM
      if (s && c && sil.current?.complete) ctx.drawImage(sil.current, s.left - c.left, s.top - c.top, s.width, s.height)
    },
  })

  usePortalReveal(section, portal, {
    from: FROM,
    to: 150,
    at: `50% ${CENTER_Y}%`,
    end: '+=220%',
    span: 0.55,
    extend: (tl, c) => {
      if (!c.full) return
      const proxy = { p: 0 }
      const q = gsap.utils.selector(section.current)
      tl.to(q('.hero-title'), { yPercent: -40, opacity: 0, duration: 0.35, ease: 'power2.in' }, 0)
        .to(q('.hero-arch'), { scale: 1.7, opacity: 0, duration: 0.5, ease: 'power2.in' }, 0)
        .to(q('.hero-ring'), { scale: 150 / FROM, duration: 0.55, ease: 'power2.in' }, 0)
        .to(q('.hero-ring'), { opacity: 0, duration: 0.1 }, 0.42)
        .to(q('.hero-ui'), { opacity: 0, y: 30, duration: 0.18 }, 0)
        .to(sil.current, { scale: 1.45, duration: 0.55, ease: 'power1.in' }, 0)
        .call(() => dissolve.invalidate(), [], 0.58)
        .set(q('.hero-black'), { autoAlpha: 1 }, 0.6)
        .set(canvas.current, { autoAlpha: 1 }, 0.6)
        .set(portal.current, { autoAlpha: 0 }, 0.6)
        .to(proxy, { p: 1, duration: 0.38, onUpdate: () => dissolve.setProgress(proxy.p) }, 0.61)
    },
  })

  return (
    <section ref={section} id="top" tabIndex={-1} className="relative h-screen overflow-hidden bg-bone text-ink outline-none" aria-label="Hero">
      {/* capa fondo (0.3x): columnatas */}
      <div className="hero-arch pointer-events-none absolute inset-x-[3vw] bottom-0 top-[30%] flex justify-between gap-[34vw]">
        <Colonnade className="h-full w-full" />
        <Colonnade className="h-full w-full" />
      </div>

      {/* título gigante detrás del portal */}
      <h1 className="hero-title display pointer-events-none absolute inset-x-0 top-[9vh] text-center text-[34vw] md:top-[5vh] md:text-[27vw]">
        BRAX
      </h1>

      {/* anillo del portal */}
      <div
        className="hero-ring pointer-events-none absolute left-1/2 rounded-full border-[14px] border-bone shadow-[0_0_0_3px_#0A0A0A,inset_0_0_0_3px_#0A0A0A]"
        style={{
          top: `${CENTER_Y}%`,
          width: 'calc(var(--r) * 2 + 28px)',
          height: 'calc(var(--r) * 2 + 28px)',
          translate: '-50% -50%',
        }}
      />

      {/* portal: escena roja con la silueta */}
      <div ref={portal} className="hatch-red absolute inset-0 bg-blood" style={{ clipPath: `circle(${FROM}% at 50% ${CENTER_Y}%)` }}>
        <img
          ref={sil}
          src={portrait}
          alt={t.hero.portraitAlt}
          width={896}
          height={1100}
          decoding="async"
          fetchPriority="high"
          className="hero-portrait absolute left-1/2 max-w-none select-none"
          style={{
            top: `calc(${CENTER_Y}% - var(--r) * 0.72)`,
            height: 'calc(var(--r) * 1.75)',
            width: 'calc(var(--r) * 1.75 * 896 / 1100)',
            translate: '-50% 0',
            transformOrigin: '50% 43%', // el zoom del portal entra hacia la cara
          }}
        />
      </div>

      <div className="hero-black invisible absolute inset-0 bg-ink" />
      <canvas ref={canvas} className="invisible absolute inset-0 h-full w-full" aria-hidden="true" />

      {/* UI en primer plano */}
      <div className="hero-ui pointer-events-none absolute inset-x-0 bottom-0 flex flex-col gap-3 p-4 md:flex-row md:items-end md:justify-between md:p-8">
        <div className="pointer-events-auto flex flex-wrap items-center gap-3 md:hidden">
          <ScrollHint />
          <SimpleToggle compact />
        </div>
        <NoteCard className="pointer-events-auto max-w-sm">
          <p className="font-display text-2xl font-black leading-none md:text-4xl">
            {t.hero.first} “Brax”
            <br />
            {t.hero.last}
          </p>
          <p className="label-lg mt-2 text-blood">{t.hero.role}</p>
          <p className="label mt-3 hidden border-t border-ink/25 pt-2 md:block">{t.hero.degree}</p>
          <p className="label mt-1 hidden md:block">↳ {t.hero.istqb}</p>
        </NoteCard>
        {/* atajos: quien sólo quiere ver una sección no tiene que recorrer todo */}
        <div className="pointer-events-auto hidden w-60 flex-col gap-3 md:flex">
          <QuickNav variant="list" />
          <SimpleToggle className="w-full" />
        </div>
      </div>
      {/* cómo avanzar */}
      <div className="hero-ui pointer-events-none absolute left-1/2 top-[calc(58%+var(--r)+26px)] hidden -translate-x-1/2 md:block">
        <ScrollHint className="pointer-events-auto whitespace-nowrap" />
      </div>
    </section>
  )
}
