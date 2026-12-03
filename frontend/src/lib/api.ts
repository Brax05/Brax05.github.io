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

export async function sendContact(payload: ContactPayload): Promise<ContactResult> {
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
