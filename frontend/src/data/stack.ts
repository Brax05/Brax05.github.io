export const ACCENT = { yolk: '#F5D90A', cyan: '#1FA4E0', acid: '#2FD36B', blood: '#E10600' }

type L = { es: string; en: string }

export type Tech = {
  name: string
  desc: L
  /** Proyectos donde se usó (sólo hechos conocidos). */
  seen?: string[]
}

export type Area = {
  id: 'frontend' | 'backend' | 'testing' | 'games'
  fig: string
  title: L
  color: string
  items: Tech[]
}

const PORTFOLIO = 'Portafolio'

export const AREAS: Area[] = [
  {
    id: 'frontend',
    fig: 'a',
    title: { es: 'Frontend', en: 'Frontend' },
    color: ACCENT.cyan,
    items: [
      { name: 'React', desc: { es: 'SPAs y PWAs con estado bien modelado.', en: 'SPAs and PWAs with well-modelled state.' }, seen: ['Gasify66', 'Simulador', 'Web ULS'] },
      { name: 'TypeScript', desc: { es: 'Tipos estrictos de punta a punta.', en: 'Strict types end to end.' }, seen: ['Gasify66', 'Simulador', 'Web ULS'] },
      { name: 'Tailwind', desc: { es: 'Sistemas de diseño con tokens.', en: 'Token-based design systems.' }, seen: ['Web ULS', PORTFOLIO] },
      { name: 'GSAP', desc: { es: 'Animación y scroll storytelling.', en: 'Animation and scroll storytelling.' }, seen: [PORTFOLIO] },
    ],
  },
  {
    id: 'backend',
    fig: 'b',
    title: { es: 'Backend & datos', en: 'Backend & data' },
    color: ACCENT.yolk,
    items: [
      { name: 'Python', desc: { es: 'Backend, automatización y escritorio.', en: 'Backend, automation and desktop.' }, seen: ['Cloe', 'Simulador', 'Robot X3'] },
      { name: 'FastAPI', desc: { es: 'APIs tipadas con Pydantic.', en: 'Typed APIs with Pydantic.' }, seen: ['Simulador', PORTFOLIO] },
      { name: 'Supabase', desc: { es: 'Postgres con Row Level Security.', en: 'Postgres with Row Level Security.' }, seen: ['Gasify66', 'Microverse', 'Web ULS'] },
      { name: 'PyQt6', desc: { es: 'Apps de escritorio.', en: 'Desktop apps.' }, seen: ['Cloe'] },
      { name: 'LLMs', desc: { es: 'Modelos locales con Ollama y Gemini, agentes y voz.', en: 'Local models with Ollama and Gemini, agents and voice.' }, seen: ['Gasify66', 'Simulador', 'Cloe', 'Robot X3'] },
    ],
  },
  {
    id: 'testing',
    fig: 'c',
    title: { es: 'Testing / QA', en: 'Testing / QA' },
    color: ACCENT.acid,
    items: [
      { name: 'Playwright', desc: { es: 'E2E en desktop y móvil.', en: 'E2E on desktop and mobile.' }, seen: ['Gasify66', PORTFOLIO] },
      { name: 'Pytest', desc: { es: 'Tests de API y lógica de negocio.', en: 'API and business-logic tests.' }, seen: [PORTFOLIO] },
      { name: 'Diseño de casos', desc: { es: 'Particiones, valores límite, exploratorio.', en: 'Partitions, boundary values, exploratory.' } },
      { name: 'ISTQB CTFL 4.0', desc: { es: 'Certificación en curso.', en: 'Certification in progress.' } },
    ],
  },
  {
    id: 'games',
    fig: 'd',
    title: { es: '3D, móvil & robótica', en: '3D, mobile & robotics' },
    color: ACCENT.blood,
    items: [
      { name: 'Unity', desc: { es: 'Juegos y apps 3D.', en: 'Games and 3D apps.' }, seen: ['Microverse'] },
      { name: 'C#', desc: { es: 'Lógica de apps y herramientas en Unity.', en: 'App logic and tools in Unity.' }, seen: ['Microverse'] },
      { name: 'AR', desc: { es: 'Realidad aumentada en Android.', en: 'Augmented reality on Android.' }, seen: ['Microverse'] },
      { name: 'Android · Java', desc: { es: 'Apps nativas accesibles y offline.', en: 'Accessible, offline native apps.' }, seen: ['Namisok'] },
      { name: 'ROS · Jetson', desc: { es: 'Robótica con LLM local en el borde.', en: 'Robotics with an on-device LLM.' }, seen: ['Robot X3'] },
    ],
  },
]

const ALIASES: Record<string, Area['id']> = {
  'c#': 'games',
  android: 'games',
  java: 'games',
  tts: 'games',
  ros: 'games',
  jetson: 'games',
  'c++': 'games',
  pwa: 'frontend',
  'next.js': 'frontend',
  'panel web': 'frontend',
  web: 'frontend',
  ollama: 'backend',
  gemini: 'backend',
  whisper: 'backend',
  llm: 'backend',
  'mercado pago': 'backend',
}

/** Color de acento para un chip de tecnología (sólo para destacar). */
export function techColor(name: string) {
  const key = name.toLowerCase()
  const area = AREAS.find((a) => a.items.some((t) => t.name.toLowerCase() === key)) ?? AREAS.find((a) => a.id === ALIASES[key])
  return area?.color ?? '#0A0A0A'
}
