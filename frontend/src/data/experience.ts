/**
 * Experiencia laboral (más reciente primero). Texto en español (es) e inglés (en).
 */
type L = { es: string; en: string }

export type Job = {
  id: string
  org: string
  place: string
  role: L
  kind?: L
  period: L
  points: L[]
  tags: string[]
  link?: { href: string; label: L }
}

export const EXPERIENCE: Job[] = [
  {
    id: 'littec',
    org: 'Littec, Universidad de La Serena',
    place: 'La Serena, Chile',
    role: { es: 'Desarrollador de Aplicaciones Móviles y Unity', en: 'Mobile & Unity Application Developer' },
    kind: { es: 'Contrato de formación', en: 'Training contract' },
    period: { es: 'may. 2026 – ago. 2026', en: 'May 2026 – Aug 2026' },
    points: [
      {
        es: 'Desarrollé Microverse, app Android en Unity con modelos biológicos 3D y realidad aumentada que funciona sin conexión en celulares de bajos recursos, desplegada para su uso en colegios.',
        en: 'Built Microverse, an Android app in Unity with 3D biological models and augmented reality that works offline on low-end phones, deployed for use in schools.',
      },
      {
        es: 'Diseñé una arquitectura por capas con catálogo híbrido (modelos incluidos y contenido remoto en Supabase) y descargas persistentes para uso sin conexión.',
        en: 'Designed a layered architecture with a hybrid catalogue (bundled models plus remote content in Supabase) and persistent downloads for offline use.',
      },
      {
        es: 'Implementé el visor de realidad aumentada y la traducción a español, inglés y portugués con Google ML Kit; construí el panel web de administración y el esquema SQL, y preparé el build .aab para Google Play.',
        en: 'Implemented the AR viewer and Spanish, English and Portuguese translation with Google ML Kit; built the admin web panel and the SQL schema, and prepared the .aab build for Google Play.',
      },
    ],
    tags: ['Unity', 'C#', 'AR', 'Supabase', 'Google ML Kit', 'Android'],
    link: { href: 'https://play.google.com/store/apps/details?id=com.microverse.app', label: { es: 'Microverse en Google Play', en: 'Microverse on Google Play' } },
  },
  {
    id: 'uls-practica',
    org: 'Universidad de La Serena',
    place: 'La Serena, Chile',
    role: {
      es: 'Práctica profesional: operaciones y coordinación de equipos de desarrollo',
      en: 'Professional internship: operations and coordination of development teams',
    },
    period: { es: 'ene. 2026 – mar. 2026', en: 'Jan 2026 – Mar 2026' },
    points: [
      {
        es: 'Coordiné 5 equipos de desarrollo, implementando metodologías de trabajo y seguimiento de tareas en Jira.',
        en: 'Coordinated 5 development teams, putting working methodologies and task tracking in Jira in place.',
      },
      {
        es: 'Levanté requerimientos con la norma IEEE 830.',
        en: 'Gathered requirements following the IEEE 830 standard.',
      },
    ],
    tags: ['Jira', 'IEEE 830'],
  },
]
