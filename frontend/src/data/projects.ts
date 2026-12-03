export type Project = {
  id: string | number
  slug: string
  title: string
  description: string
  description_en?: string | null
  stack: string[]
  image_url?: string | null
  repo_url?: string | null
  demo_url?: string | null
  order: number
}

const GH = 'https://github.com/Brax05'

/** Destino principal al hacer click: la página desplegada si existe; si no, GitHub. */
export const projectHref = (p: Project) => p.demo_url || p.repo_url || null

/** La “demo” es la ficha de una tienda de apps (Google Play). */
export const isStoreUrl = (url?: string | null) => !!url && /play\.google\.com/.test(url)

/**
 * Respaldo local: se usa si VITE_API_URL no está definido o la API no responde.
 * Mantener en sincronía con supabase/seed.sql.
 */
const PROJECTS: Project[] = [
  {
    id: 7,
    slug: 'gasify66',
    title: 'Gasify66',
    description:
      'Cálculo hidráulico y trazado a escala de redes interiores de gas en baja presión según el DS 66 (Chile): memoria de cálculo por tramo para GN y GLP, diagrama 2D interactivo, verificación de recintos, chat IA, informes con hash de integridad y pagos con Mercado Pago.',
    description_en:
      'Hydraulic sizing and to-scale layout of low-pressure indoor gas networks under Chile’s DS 66: per-section calculation for NG and LPG, interactive 2D diagram, room checks, AI chat, integrity-hashed reports and Mercado Pago payments.',
    stack: ['Next.js', 'TypeScript', 'Supabase', 'Mercado Pago', 'LLM', 'Playwright'],
    // repo privado: sólo se enlaza la demo pública
    demo_url: 'https://gasify66.com',
    order: 1,
  },
  {
    id: 1,
    slug: 'swarm-simulator',
    title: 'Simulador Multi-Agente',
    description:
      'Dinámicas de opinión con 15–30 agentes LLM autónomos, 100 % local en una GPU de 6 GB. Eventos, rumores y agentes títere en vivo, corrida gemela para medir el efecto causal e informe final.',
    description_en:
      'Opinion dynamics with 15–30 autonomous LLM agents, fully local on a 6 GB GPU. Live events, rumours and puppet agents, a twin run to measure causal effect, and a final report.',
    stack: ['Python', 'FastAPI', 'React', 'TypeScript', 'Ollama'],
    repo_url: `${GH}/swarm-simulator`,
    order: 5,
  },
  {
    id: 2,
    slug: 'microverse',
    title: 'Microverse',
    description:
      'App educativa en Unity para explorar modelos biológicos en 3D y realidad aumentada, con modo offline y catálogo administrado desde un panel web en React + Supabase.',
    description_en:
      'Educational Unity app to explore biological models in 3D and AR, with offline mode and a catalogue managed from a React + Supabase web panel.',
    stack: ['Unity', 'C#', 'AR', 'Supabase', 'React'],
    repo_url: `${GH}/App-Microverse`,
    demo_url: 'https://play.google.com/store/apps/details?id=com.microverse.app',
    order: 2,
  },
  {
    id: 3,
    slug: 'cloe',
    title: 'Cloe',
    description:
      'Asistente de escritorio para Linux con personalidad: mascota flotante con chat en streaming, modo llamada por voz, visión de pantalla y una terminal segura con filtro de 3 niveles.',
    description_en:
      'Linux desktop assistant with a personality: a floating pet with streaming chat, real-time voice calls, screen vision and a 3-level filtered safe terminal.',
    stack: ['Python', 'PyQt6', 'Ollama', 'Gemini', 'Whisper'],
    repo_url: `${GH}/Cloe---Asistente-Personal-con-IA`,
    order: 3,
  },
  {
    id: 4,
    slug: 'robot-x3',
    title: 'Robot ROSMASTER X3 Plus',
    description:
      'Pasantía: un LLM local (Llama 3.2 en Ollama) corriendo en una NVIDIA Jetson para el control e interacción del robot, con cámara de profundidad y panel web.',
    description_en:
      'Internship: a local LLM (Llama 3.2 on Ollama) running on an NVIDIA Jetson to control and interact with the robot, with a depth camera and a web panel.',
    stack: ['ROS', 'Python', 'C++', 'Ollama', 'Jetson'],
    repo_url: `${GH}/Pasantia-Robot-masterX3-plus`,
    order: 6,
  },
  {
    id: 5,
    slug: 'carrera-uls',
    title: 'Web Ing. en Computación ULS',
    description:
      'Propuesta de sitio para la Escuela de Ingeniería en Computación de la Universidad de La Serena: noticias, estudiantes, malla curricular y contacto.',
    description_en:
      'Proposed site for the Computer Engineering school at Universidad de La Serena: news, students, curriculum and contact.',
    stack: ['React', 'TypeScript', 'Tailwind', 'Supabase'],
    repo_url: `${GH}/Propuesta-P-gina-Web-Carrera-Computaci-n`,
    demo_url: 'https://propuesta-de-pagina-web-carrera-de-eight.vercel.app/',
    order: 4,
  },
  {
    id: 6,
    slug: 'namisok',
    title: 'Namisok (AAC)',
    description:
      'App Android de comunicación aumentativa para personas con dificultades de habla: tablero de pictogramas, texto a voz y frases rápidas, 100 % offline.',
    description_en:
      'Android augmentative-communication app for people with speech difficulties: pictogram board, text-to-speech and quick phrases, fully offline.',
    stack: ['Java', 'Android', 'TTS'],
    repo_url: `${GH}/Aplicacion-de-Asistencia-Comunicativa-AAC-TTS-`,
    order: 7,
  },
]

export const FALLBACK_PROJECTS: Project[] = [...PROJECTS].sort((a, b) => a.order - b.order)
