import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react'

const es = {
  header: { brand: 'BRAX — Portafolio', contact: 'Contacto', lang: 'EN' },
  nav: {
    jump: 'Ir directo a',
    index: 'Índice',
    close: 'Cerrar índice',
    top: 'Inicio',
    simple: 'Vista simple',
    simpleHint: 'sin animaciones, carga rápida',
    animated: 'Vista animada',
    animatedHint: 'volver a la versión completa',
    items: { 'sobre-mi': 'Sobre mí', experiencia: 'Experiencia', stack: 'Stack', proyectos: 'Proyectos', qa: 'QA', contacto: 'Contacto' },
  },
  hero: {
    first: 'Brandon',
    last: 'Muñoz Bugueño',
    role: 'QA · Full-stack',
    degree: 'Ingeniero en Computación & Lic. en Ciencias de la Computación — Universidad de La Serena',
    istqb: 'Preparando ISTQB CTFL 4.0',
    scroll: 'Desliza para cruzar',
    wheel: 'Usa la rueda del mouse para entrar',
    swipe: 'Desliza hacia arriba para entrar',
    more: 'Desliza para ver más',
    portraitAlt: 'Retrato grabado de Brandon “Brax” Muñoz',
  },
  about: {
    kicker: 'Nº 01 — Sobre mí',
    title: 'Rompo cosas a propósito.',
    body: 'Para que no se rompan en producción. Soy QA Engineer y desarrollador full-stack: diseño, construyo y pruebo de punta a punta. Trabajo freelance en web y me estoy certificando en ISTQB CTFL 4.0.',
    location: 'La Serena, Chile',
    portraitAlt: 'Retrato de Brandon “Brax” Muñoz',
    more: 'Más sobre mí',
    cta: '¿Hablamos?',
  },
  experience: { kicker: 'Nº 02 — Experiencia', title: 'Experiencia' },
  stack: {
    kicker: 'Nº 03 — Lámina II · Herramientas',
    title: 'Stack',
    caption: 'fig. 2 — Instrumentos de trabajo: lo que uso y dónde lo usé.',
    seen: 'Visto en',
    footer: 'Catálogo de herramientas de B. Muñoz',
  },
  projects: {
    kicker: 'Nº 04 — Proyectos',
    title: 'Proyectos',
    intro: 'Seis viñetas. Haz click en una para abrir la demo o el código en GitHub.',
    repo: 'Código',
    demo: 'Demo',
    openDemo: 'Ver demo ↗',
    store: 'Google Play',
    openStore: 'Ver en Google Play ↗',
    openRepo: 'Ver en GitHub ↗',
    drag: 'Sigue bajando',
  },
  qa: {
    kicker: 'Nº 05 — Inspección',
    title: 'QA / Testing',
    body: 'Cada línea pasa por la lupa. Automatizo lo repetible y exploro lo que nadie escribió en el ticket.',
    tools: 'Herramientas',
    cases: 'Casos de prueba de este sitio',
    istqb: 'ISTQB CTFL 4.0',
    istqbState: 'En curso',
    allGreen: 'Todo en verde',
    cut: '¡Inspección!',
  },
  contact: {
    kicker: 'Nº 06 — Cierre',
    title: 'Hablemos',
    body: '¿Proyecto web, testing o algo que todavía no tiene nombre? Escríbeme.',
    name: 'Nombre',
    email: 'Email',
    message: 'Mensaje',
    send: 'Enviar',
    sending: 'Enviando…',
    ok: 'Mensaje recibido. Te respondo pronto.',
    error: 'No se pudo enviar',
    rate: 'Demasiados mensajes seguidos. Intenta en unos minutos.',
    noApi: 'El formulario aún no está conectado. Búscame en GitHub mientras tanto.',
    required: 'Completa este campo',
    invalidEmail: 'Email inválido',
    shortMessage: 'Cuéntame un poco más (mín. 10 caracteres)',
    footer: 'Hecho con React, GSAP y tinta.',
    direct: 'O contáctame directo',
    emailLabel: 'Email',
    phoneLabel: 'Teléfono',
    copy: 'Copiar',
    copied: 'Copiado ✓',
    backToTop: 'Volver al inicio',
  },
}

type Dict = typeof es

const en: Dict = {
  header: { brand: 'BRAX — Portfolio', contact: 'Contact', lang: 'ES' },
  nav: {
    jump: 'Jump to',
    index: 'Index',
    close: 'Close index',
    top: 'Start',
    simple: 'Simple view',
    simpleHint: 'no animations, loads fast',
    animated: 'Animated view',
    animatedHint: 'back to the full experience',
    items: { 'sobre-mi': 'About', experiencia: 'Experience', stack: 'Stack', proyectos: 'Projects', qa: 'QA', contacto: 'Contact' },
  },
  hero: {
    first: 'Brandon',
    last: 'Muñoz Bugueño',
    role: 'QA · Full-stack',
    degree: 'Computer Engineer & B.Sc. in Computer Science — Universidad de La Serena',
    istqb: 'Preparing ISTQB CTFL 4.0',
    scroll: 'Scroll to cross',
    wheel: 'Use your mouse wheel to step in',
    swipe: 'Swipe up to step in',
    more: 'Scroll to see more',
    portraitAlt: 'Engraved portrait of Brandon “Brax” Muñoz',
  },
  about: {
    kicker: 'Nº 01 — About',
    title: 'I break things on purpose.',
    body: 'So they don’t break in production. I’m a QA Engineer and full-stack developer: I design, build and test end to end. I freelance on the web and I’m working towards ISTQB CTFL 4.0.',
    location: 'La Serena, Chile',
    portraitAlt: 'Portrait of Brandon “Brax” Muñoz',
    more: 'More about me',
    cta: 'Let’s talk',
  },
  experience: { kicker: 'Nº 02 — Experience', title: 'Experience' },
  stack: {
    kicker: 'Nº 03 — Plate II · Tools',
    title: 'Stack',
    caption: 'fig. 2 — Tools of the trade: what I use and where I used it.',
    seen: 'Seen in',
    footer: 'Catalogue of tools — B. Muñoz',
  },
  projects: {
    kicker: 'Nº 04 — Projects',
    title: 'Projects',
    intro: 'Six panels. Click one to open the live demo or the code on GitHub.',
    repo: 'Code',
    demo: 'Demo',
    openDemo: 'Open demo ↗',
    store: 'Google Play',
    openStore: 'Get it on Google Play ↗',
    openRepo: 'View on GitHub ↗',
    drag: 'Keep scrolling',
  },
  qa: {
    kicker: 'Nº 05 — Inspection',
    title: 'QA / Testing',
    body: 'Every line goes under the lens. I automate what repeats and explore what nobody wrote in the ticket.',
    tools: 'Tools',
    cases: 'Test cases for this site',
    istqb: 'ISTQB CTFL 4.0',
    istqbState: 'In progress',
    allGreen: 'All green',
    cut: 'Inspection!',
  },
  contact: {
    kicker: 'Nº 06 — Closing',
    title: 'Let’s talk',
    body: 'Web project, testing, or something that doesn’t have a name yet? Write to me.',
    name: 'Name',
    email: 'Email',
    message: 'Message',
    send: 'Send',
    sending: 'Sending…',
    ok: 'Message received. I’ll get back to you soon.',
    error: 'Could not send',
    rate: 'Too many messages in a row. Try again in a few minutes.',
    noApi: 'The form isn’t connected yet. Find me on GitHub meanwhile.',
    required: 'Fill in this field',
    invalidEmail: 'Invalid email',
    shortMessage: 'Tell me a bit more (min. 10 characters)',
    footer: 'Made with React, GSAP and ink.',
    direct: 'Or reach me directly',
    emailLabel: 'Email',
    phoneLabel: 'Phone',
    copy: 'Copy',
    copied: 'Copied ✓',
    backToTop: 'Back to top',
  },
}

export type Lang = 'es' | 'en'
type Ctx = { lang: Lang; t: Dict; toggle: () => void }

const I18nContext = createContext<Ctx | null>(null)

export function I18nProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<Lang>(() => (localStorage.getItem('lang') === 'en' ? 'en' : 'es'))
  useEffect(() => {
    document.documentElement.lang = lang
    localStorage.setItem('lang', lang)
  }, [lang])
  const value = useMemo<Ctx>(
    () => ({ lang, t: lang === 'es' ? es : en, toggle: () => setLang((l) => (l === 'es' ? 'en' : 'es')) }),
    [lang],
  )
  return <I18nContext.Provider value={value}>{children}</I18nContext.Provider>
}

export function useI18n() {
  const ctx = useContext(I18nContext)
  if (!ctx) throw new Error('useI18n fuera de I18nProvider')
  return ctx
}
