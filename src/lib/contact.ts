export type ContactPayload = {
  name: string
  email: string
  phone: string
  message: string
}

export type SubmitResult = { ok: true } | { ok: false; reason: 'not-configured' | 'network' | 'server' }

const endpoint = (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined)?.trim()

export const contactConfigured = Boolean(endpoint)

/**
 * Sends the form as JSON to VITE_CONTACT_ENDPOINT (Formspree, Getform, own API…).
 * Never fakes success: without an endpoint it reports `not-configured`.
 */
export async function submitContact(data: ContactPayload): Promise<SubmitResult> {
  if (!endpoint) return { ok: false, reason: 'not-configured' }
  try {
    const res = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ ...data, _subject: `Upit s web stranice – ${data.name}` }),
    })
    return res.ok ? { ok: true } : { ok: false, reason: 'server' }
  } catch {
    return { ok: false, reason: 'network' }
  }
}
