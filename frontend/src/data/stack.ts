export const ACCENT = { yolk: '#F5D90A', cyan: '#1FA4E0', acid: '#2FD36B', blood: '#E10600' }

type L = { es: string; en: string }

export type Tech = {
  name: string
  desc: L
  /** Proyectos donde se usó (sólo hechos conocidos). */
  seen?: string[]
}

export type Area = {
  id: 'web' | 'ai' | 'testing' | 'mobile'
  fig: string
  title: L
  color: string
  items: Tech[]
}

const PORTFOLIO = 'Portafolio'

/** Lámina principal: cuatro áreas ilustradas. */
export const AREAS: Area[] = [
  {
    id: 'web',
    fig: 'a',
    title: { es: 'Web y backend', en: 'Web & backend' },
    color: ACCENT.cyan,
    items: [
      { name: 'React · Next.js', desc: { es: 'SPAs, PWAs y apps con SSR.', en: 'SPAs, PWAs and SSR apps.' }, seen: ['Gasify66', 'Microverse', 'Simulador', 'Web ULS'] },
      { name: 'TypeScript', desc: { es: 'Tipos estrictos de punta a punta.', en: 'Strict types end to end.' }, seen: ['Gasify66', 'Simulador', 'Web ULS'] },
      { name: 'Tailwind CSS', desc: { es: 'Sistemas de diseño con tokens.', en: 'Token-based design systems.' }, seen: ['Web ULS', PORTFOLIO] },
      { name: 'FastAPI', desc: { es: 'APIs tipadas con Pydantic.', en: 'Typed APIs with Pydantic.' }, seen: ['Simulador', PORTFOLIO] },
      { name: 'Supabase', desc: { es: 'Postgres con Row Level Security.', en: 'Postgres with Row Level Security.' }, seen: ['Gasify66', 'Microverse', 'Web ULS'] },
      { name: 'APIs REST · WebSocket', desc: { es: 'Contratos claros y datos en tiempo real.', en: 'Clear contracts and real-time data.' } },
    ],
  },
  {
    id: 'ai',
    fig: 'b',
    title: { es: 'IA', en: 'AI' },
    color: ACCENT.yolk,
    items: [
      { name: 'LLMs locales · Ollama', desc: { es: 'Modelos en la propia máquina, agentes y voz.', en: 'On-device models, agents and voice.' }, seen: ['Cloe', 'Simulador', 'Robot X3'] },
      { name: 'Salida estructurada', desc: { es: 'Respuestas validadas con JSON Schema.', en: 'Responses validated with JSON Schema.' } },
      { name: 'APIs de IA', desc: { es: 'Integración con Groq y Gemini.', en: 'Integrations with Groq and Gemini.' }, seen: ['Cloe'] },
    ],
  },
  {
    id: 'testing',
    fig: 'c',
    title: { es: 'Testing / QA', en: 'Testing / QA' },
    color: ACCENT.acid,
    items: [
      { name: 'Playwright', desc: { es: 'E2E en desktop y móvil.', en: 'E2E on desktop and mobile.' }, seen: ['Gasify66', PORTFOLIO] },
      { name: 'Vitest', desc: { es: 'Tests unitarios y de componentes.', en: 'Unit and component tests.' } },
      { name: 'pytest', desc: { es: 'Tests de API y lógica de negocio.', en: 'API and business-logic tests.' }, seen: [PORTFOLIO] },
      { name: 'Diseño de casos', desc: { es: 'Particiones, valores límite, exploratorio.', en: 'Partitions, boundary values, exploratory.' } },
      { name: 'ISTQB CTFL 4.0', desc: { es: 'Certificación en curso.', en: 'Certification in progress.' } },
    ],
  },
  {
    id: 'mobile',
    fig: 'd',
    title: { es: 'Móvil y juegos', en: 'Mobile & games' },
    color: ACCENT.blood,
    items: [
      { name: 'Unity · C#', desc: { es: 'Apps y juegos 3D.', en: '3D apps and games.' }, seen: ['Microverse'] },
      { name: 'Realidad aumentada', desc: { es: 'Visores AR en Android.', en: 'AR viewers on Android.' }, seen: ['Microverse'] },
      { name: 'Android', desc: { es: 'Builds AAB y publicación en Google Play.', en: 'AAB builds and Google Play releases.' }, seen: ['Microverse'] },
      { name: 'Firebase', desc: { es: 'Servicios en la nube para apps.', en: 'Cloud services for apps.' } },
    ],
  },
]

/** Ficha bajo la lámina: listas cortas sin ilustración. */
export const EXTRAS: { id: string; title: L; items: L[] }[] = [
  {
    id: 'lenguajes',
    title: { es: 'Lenguajes', en: 'Languages' },
    items: ['TypeScript', 'JavaScript', 'Python', 'C#', 'Java', 'SQL'].map((x) => ({ es: x, en: x })),
  },
  {
    id: 'herramientas',
    title: { es: 'Herramientas', en: 'Tools' },
    items: ['Git', 'GitHub Actions', 'Docker', 'AWS', 'Linux', 'Jira'].map((x) => ({ es: x, en: x })),
  },
  {
    id: 'idiomas',
    title: { es: 'Idiomas', en: 'Spoken languages' },
    items: [
      { es: 'Español — nativo', en: 'Spanish — native' },
      { es: 'Inglés — básico', en: 'English — basic' },
    ],
  },
]

const ALIASES: Record<string, Area['id']> = {
  react: 'web',
  'next.js': 'web',
  tailwind: 'web',
  'mercado pago': 'web',
  python: 'web',
  'panel web': 'web',
  web: 'web',
  ollama: 'ai',
  gemini: 'ai',
  groq: 'ai',
  whisper: 'ai',
  llm: 'ai',
  unity: 'mobile',
  'c#': 'mobile',
  ar: 'mobile',
  android: 'mobile',
  java: 'mobile',
  tts: 'mobile',
  ros: 'mobile',
  jetson: 'mobile',
  'c++': 'mobile',
}

/** Color de acento para un chip de tecnología (sólo para destacar). */
export function techColor(name: string) {
  const key = name.toLowerCase()
  const area = AREAS.find((a) => a.items.some((t) => t.name.toLowerCase() === key)) ?? AREAS.find((a) => a.id === ALIASES[key])
  return area?.color ?? '#0A0A0A'
}
