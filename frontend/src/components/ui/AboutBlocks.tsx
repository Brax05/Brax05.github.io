import { ABOUT_BLOCKS, type AboutBlock } from '../../data/about'
import { useI18n } from '../../lib/i18n'
import { jumpTo } from '../../lib/lenis'

/** Cuatro viñetas bajo "Sobre mí": qué hago, cómo trabajo, formación y ahora mismo. */
export function AboutBlocks() {
  const { t } = useI18n()
  return (
    <div className="about-cards relative mx-auto mt-20 max-w-[1680px] md:mt-28">
      <p className="about-more label mb-6 flex items-center gap-3 text-bone/70">
        <span className="h-px w-10 bg-blood" />
        {t.about.more}
      </p>
      <div className="grid gap-8 md:grid-cols-2 2xl:grid-cols-4">
        {ABOUT_BLOCKS.map((b, i) => (
          <Card key={b.id} block={b} tilt={i % 2 ? 0.4 : -0.4} cta={t.about.cta} />
        ))}
      </div>
    </div>
  )
}

function Card({ block, tilt, cta }: { block: AboutBlock; tilt: number; cta: string }) {
  const { lang } = useI18n()
  const accent = block.accent
  return (
    <article
      className={`about-card flex h-full flex-col border-[3px] p-5 md:p-6 ${
        accent ? 'hatch-red border-ink bg-blood text-bone shadow-[8px_8px_0_#F4F1EA]' : 'border-ink bg-bone text-ink shadow-[8px_8px_0_#E10600]'
      }`}
      style={{ rotate: `${tilt}deg` }}
      aria-labelledby={`about-${block.id}`}
    >
      <header className="mb-5 flex items-baseline justify-between gap-3 border-b-2 border-current pb-3">
        <h3 id={`about-${block.id}`} className="font-display text-3xl font-black leading-none [font-variant-ligatures:none]">
          {block.title[lang]}
        </h3>
        <span className="label shrink-0 bg-ink px-1.5 py-0.5 text-bone">{block.kicker[lang]}</span>
      </header>

      {block.kind === 'list' && (
        <ul className="flex flex-col gap-4">
          {block.items.map((it) => (
            <li key={it.title.es} className="flex gap-3">
              <span
                aria-hidden="true"
                className={`mt-1.5 h-3 w-3 shrink-0 border-2 ${accent ? 'border-bone bg-ink' : 'border-ink'}`}
                style={it.color ? { background: it.color } : undefined}
              />
              <div>
                <p className="font-semibold leading-snug">{it.title[lang]}</p>
                {it.detail && <p className={`mt-0.5 text-sm leading-relaxed ${accent ? 'text-bone/85' : 'text-ink/75'}`}>{it.detail[lang]}</p>}
              </div>
            </li>
          ))}
        </ul>
      )}

      {block.kind === 'steps' && (
        <ol className="flex flex-col gap-4">
          {block.items.map((it, n) => (
            <li key={it.title.es} className="flex gap-4">
              <span aria-hidden="true" className="w-6 shrink-0 font-display text-4xl font-black leading-[0.8] text-blood">
                {n + 1}
              </span>
              <p className="text-sm leading-relaxed">
                <strong className="text-base font-semibold">{it.title[lang]}</strong> {it.detail?.[lang]}
              </p>
            </li>
          ))}
        </ol>
      )}

      {block.kind === 'timeline' && (
        <ol className="relative flex flex-col gap-5 border-l-[3px] border-ink pl-5">
          {block.items.map((it, n) => {
            const last = n === block.items.length - 1
            return (
              <li key={it.title.es} className="relative">
                <span
                  aria-hidden="true"
                  className={`absolute -left-[30px] top-1 h-4 w-4 rounded-full border-[3px] border-ink ${last ? 'bg-bone' : 'bg-blood'}`}
                />
                <p className="font-semibold leading-snug">{it.title[lang]}</p>
                {it.detail && <p className={`mt-0.5 text-sm ${last ? 'label text-blood' : 'text-ink/75'}`}>{it.detail[lang]}</p>}
              </li>
            )
          })}
        </ol>
      )}

      {accent && (
        <div className="mt-auto pt-6">
          <button
            type="button"
            onClick={() => jumpTo('contacto')}
            className="label-lg border-2 border-ink bg-bone px-4 py-2.5 text-ink shadow-[4px_4px_0_#0A0A0A] transition-[translate,box-shadow] duration-150 hover:-translate-y-0.5 hover:shadow-[6px_6px_0_#0A0A0A] active:translate-y-0.5 active:shadow-none"
          >
            {cta} →
          </button>
        </div>
      )}
    </article>
  )
}
