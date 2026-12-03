import { ACCENT } from './stack'

/**
 * Bloques de "Sobre mí" bajo la presentación. Editar libremente: sólo hechos reales.
 * Cada texto va en español (es) e inglés (en).
 */
type L = { es: string; en: string }

export type AboutItem = { title: L; detail?: L; color?: string }

export type AboutBlock = {
  id: 'hago' | 'trabajo' | 'formacion' | 'ahora'
  kicker: L
  title: L
  /** list = viñetas con título y detalle · steps = pasos numerados · timeline = línea de tiempo */
  kind: 'list' | 'steps' | 'timeline'
  items: AboutItem[]
  /** Bloque destacado en rojo con botón a Contacto */
  accent?: boolean
}

export const ABOUT_BLOCKS: AboutBlock[] = [
  {
    id: 'hago',
    kicker: { es: '01.a', en: '01.a' },
    title: { es: 'Lo que hago', en: 'What I do' },
    kind: 'list',
    items: [
      {
        color: ACCENT.acid,
        title: { es: 'Testing y QA', en: 'Testing & QA' },
        detail: {
          es: 'Diseño casos de prueba, automatizo E2E con Playwright y pruebo APIs con Pytest.',
          en: 'I design test cases, automate E2E with Playwright and test APIs with Pytest.',
        },
      },
      {
        color: ACCENT.cyan,
        title: { es: 'Desarrollo full-stack', en: 'Full-stack development' },
        detail: {
          es: 'React y TypeScript al frente; FastAPI, Next.js y Supabase detrás.',
          en: 'React and TypeScript up front; FastAPI, Next.js and Supabase behind.',
        },
      },
      {
        color: ACCENT.yolk,
        title: { es: 'IA aplicada', en: 'Applied AI' },
        detail: {
          es: 'LLMs locales con Ollama, agentes y voz: Cloe, el simulador multi-agente, el robot X3.',
          en: 'Local LLMs with Ollama, agents and voice: Cloe, the multi-agent simulator, the X3 robot.',
        },
      },
      {
        color: ACCENT.blood,
        title: { es: '3D, móvil y robótica', en: '3D, mobile & robotics' },
        detail: { es: 'Unity con realidad aumentada, Android nativo y ROS sobre NVIDIA Jetson.', en: 'Unity with AR, native Android and ROS on NVIDIA Jetson.' },
      },
    ],
  },
  {
    id: 'trabajo',
    kicker: { es: '01.b', en: '01.b' },
    title: { es: 'Cómo trabajo', en: 'How I work' },
    kind: 'steps',
    items: [
      {
        title: { es: 'Entender qué no puede fallar', en: 'Find what must not fail' },
        detail: { es: 'y convertirlo en casos de prueba antes de escribir código.', en: 'and turn it into test cases before writing code.' },
      },
      {
        title: { es: 'Automatizar lo repetible', en: 'Automate the repeatable' },
        detail: { es: 'y explorar a mano lo que nadie escribió en el ticket.', en: 'and explore by hand what nobody wrote in the ticket.' },
      },
      {
        title: { es: 'Tipos estrictos de punta a punta', en: 'Strict types end to end' },
        detail: { es: 'con datos validados en cada frontera: formularios, API y base de datos.', en: 'with data validated at every boundary: forms, API and database.' },
      },
      {
        title: { es: 'Entregar algo que se pueda probar', en: 'Ship something testable' },
        detail: { es: 'desplegado, con tests y documentado; no sólo una demo.', en: 'deployed, tested and documented; not just a demo.' },
      },
    ],
  },
  {
    id: 'formacion',
    kicker: { es: '01.c', en: '01.c' },
    title: { es: 'Formación', en: 'Education' },
    kind: 'timeline',
    items: [
      { title: { es: 'Ingeniería en Computación', en: 'Computer Engineering' }, detail: { es: 'Universidad de La Serena', en: 'Universidad de La Serena' } },
      {
        title: { es: 'Lic. en Ciencias de la Computación', en: 'B.Sc. in Computer Science' },
        detail: { es: 'Universidad de La Serena', en: 'Universidad de La Serena' },
      },
      {
        title: { es: 'Técnico de Nivel Medio en Programación', en: 'Programming Technician (technical high school)' },
        detail: { es: 'Enseñanza media técnico-profesional', en: 'Vocational secondary education' },
      },
      {
        title: { es: 'Pasantía en robótica', en: 'Robotics internship' },
        detail: { es: 'LLM local en un ROSMASTER X3 Plus con NVIDIA Jetson', en: 'Local LLM on a ROSMASTER X3 Plus with NVIDIA Jetson' },
      },
      { title: { es: 'Certificado en Unity', en: 'Unity certificate' } },
      { title: { es: 'ISTQB CTFL 4.0', en: 'ISTQB CTFL 4.0' }, detail: { es: 'En curso', en: 'In progress' } },
    ],
  },
  {
    id: 'ahora',
    kicker: { es: '01.d', en: '01.d' },
    title: { es: 'Ahora mismo', en: 'Right now' },
    kind: 'list',
    accent: true,
    items: [
      { title: { es: 'Gasify66 en producción', en: 'Gasify66 in production' }, detail: { es: 'Redes de gas según DS 66 · gasify66.com', en: 'Gas networks under DS 66 · gasify66.com' } },
      { title: { es: 'Microverse publicada', en: 'Microverse is live' }, detail: { es: 'App educativa con AR en Google Play', en: 'Educational AR app on Google Play' } },
      { title: { es: 'Freelance web', en: 'Freelance web' }, detail: { es: 'Sitios y apps a medida, con tests', en: 'Custom sites and apps, tested' } },
    ],
  },
]
