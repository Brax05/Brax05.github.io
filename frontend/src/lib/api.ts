import { FALLBACK_PROJECTS, type Project } from '../data/projects'

const API_URL = (import.meta.env.VITE_API_URL as string | undefined)?.replace(/\/$/, '') ?? ''

export async function fetchProjects(signal?: AbortSignal): Promise<Project[]> {
  if (!API_URL) return FALLBACK_PROJECTS
  try {
    const res = await fetch(`${API_URL}/projects`, { signal })
    if (!res.ok) throw new Error(String(res.status))
    const data = (await res.json()) as Project[]
    return data.length ? data : FALLBACK_PROJECTS
  } catch (err) {
    if ((err as Error).name === 'AbortError') throw err
    return FALLBACK_PROJECTS
  }
}

export type ContactPayload = { name: string; email: string; message: string; website: string }
export type ContactResult = { ok: true } | { ok: false; status: number; detail: string }

/** Clave pública de Web3Forms (los mensajes llegan al email asociado). Es pública por diseño. */
const WEB3FORMS_KEY = (import.meta.env.VITE_WEB3FORMS_KEY as string | undefined) ?? ''

export const contactConfigured = () => !!(WEB3FORMS_KEY || API_URL)

export async function sendContact(payload: ContactPayload): Promise<ContactResult> {
  // honeypot lleno = bot: se responde "ok" sin enviar nada
  if (payload.website) return { ok: true }
  if (WEB3FORMS_KEY) return sendWeb3Forms(payload)
  if (!API_URL) return { ok: false, status: 0, detail: 'API no configurada' }
  try {
    const res = await fetch(`${API_URL}/contact`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    if (res.ok) return { ok: true }
    const body = await res.json().catch(() => ({}))
    const detail = typeof body.detail === 'string' ? body.detail : 'Error de validación'
    return { ok: false, status: res.status, detail }
  } catch {
    return { ok: false, status: 0, detail: 'Sin conexión' }
  }
}

/** Web3Forms: formulario → email sin backend propio (sirve en GitHub Pages). */
async function sendWeb3Forms({ name, email, message }: ContactPayload): Promise<ContactResult> {
  try {
    // FormData = "simple request" de CORS: sin preflight OPTIONS (Cloudflare de Web3Forms lo rechaza a veces)
    const form = new FormData()
    form.append('access_key', WEB3FORMS_KEY)
    form.append('subject', `Portafolio — mensaje de ${name}`)
    form.append('from_name', 'Portafolio Brax')
    form.append('name', name)
    form.append('email', email) // Web3Forms lo usa como reply-to: responder el correo le contesta a quien escribió
    form.append('message', message)
    const res = await fetch('https://api.web3forms.com/submit', { method: 'POST', body: form })
    const body = await res.json().catch(() => ({}))
    if (res.ok && body.success !== false) return { ok: true }
    return { ok: false, status: res.status, detail: typeof body.message === 'string' ? body.message : 'Error al enviar' }
  } catch {
    return { ok: false, status: 0, detail: 'Sin conexión' }
  }
}
