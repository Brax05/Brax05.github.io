/**
 * "Vista simple": el sitio sin pins, scrub, scroll suave ni animaciones, para recorrerlo rápido.
 * Se guarda en localStorage y también se puede abrir con ?simple=1 (o salir con ?simple=0).
 * Se evalúa al cargar el módulo —antes del primer render— y marca <html class="simple">.
 */
const KEY = 'brax-simple'

function read() {
  try {
    const q = new URLSearchParams(window.location.search).get('simple')
    if (q !== null) {
      if (q === '0') localStorage.removeItem(KEY)
      else localStorage.setItem(KEY, '1')
    }
    return localStorage.getItem(KEY) === '1'
  } catch {
    return false
  }
}

export const SIMPLE = typeof window !== 'undefined' && read()
if (SIMPLE) document.documentElement.classList.add('simple')

/** Sin animaciones: vista simple o el sistema pide reducir movimiento. */
export const lessMotion = () => SIMPLE || window.matchMedia('(prefers-reduced-motion: reduce)').matches

/** Cambia de vista recargando desde el inicio (desmontar pins y Lenis en caliente no vale la pena). */
export function setSimple(on: boolean) {
  try {
    if (on) localStorage.setItem(KEY, '1')
    else localStorage.removeItem(KEY)
  } catch {
    /* sin storage: el parámetro de la URL lo mantiene */
  }
  const url = new URL(window.location.href)
  url.searchParams.set('simple', on ? '1' : '0')
  url.hash = ''
  window.location.assign(url.toString())
}
