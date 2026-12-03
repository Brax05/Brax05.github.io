/** Secciones a las que se puede saltar (ids de los <section>). */
export const SECTIONS = ['sobre-mi', 'experiencia', 'stack', 'proyectos', 'qa', 'contacto'] as const
export type SectionId = (typeof SECTIONS)[number]
