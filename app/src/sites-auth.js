const destinations = new Set(['mijn', 'contact', 'wachtlijst'])
export function chatGPTSignInPath(next = 'mijn') {
  const dest = destinations.has(next) ? next : 'mijn'
  return '/signin-with-chatgpt?return_to=' + encodeURIComponent('/?verder=' + dest)
}
export function chatGPTSignOutPath() {
  return '/signout-with-chatgpt?return_to=%2F'
}
export function readDestination() {
  const next = new URLSearchParams(location.search).get('verder')
  if (!destinations.has(next)) return false
  window.history.replaceState(null, '', '/#' + next)
  return true
}

export async function api(endpoint, data) {
  const verb = data === undefined ? 'GET' : endpoint === 'progress' ? 'PUT' : 'POST'
  let response, body
  try {
    response = await fetch('/api/' + endpoint, {
      method: verb,
      headers: { 'Content-Type': 'application/json', 'X-Rijreflex': '1' },
      body: JSON.stringify(data),
      credentials: 'same-origin',
      cache: 'no-store',
      keepalive: endpoint === 'progress',
      signal: AbortSignal.timeout(16000),
      redirect: 'error',
    })
    body = await response.json()
  } catch {
    throw Error('Controleer je verbinding en probeer het opnieuw.')
  }
  if (!response.ok || !body.ok) {
    const e = Error(body.error || 'Dat is niet gelukt. Probeer het nog eens.')
    e.status = response.status
    if (e.status === 409 && 'revision' in body && 'progress' in body) e.latest = body
    throw e
  }
  return body
}

export function sameGeneration(old, current) {
  return !old || (!!current && old.split('.')[0] === current.split('.')[0])
}

const retryKey = 'rijreflex-herstel-v1'
// Only an explicit sign-in retry can create this temporary tab-bound copy.
export function preserveForSignIn(actor, base, current) {
  try {
    sessionStorage.setItem(
      retryKey,
      JSON.stringify({ actor, base, current, until: Date.now() + 10 * 60 * 1000 }),
    )
    return true
  } catch {
    return false
  }
}
export function resumeAfterSignIn(viewer) {
  try {
    const raw = sessionStorage.getItem(retryKey)
    if (!raw) return null
    sessionStorage.removeItem(retryKey)
    const draft = JSON.parse(raw)
    if (
      viewer.actor &&
      viewer.actor === draft.actor &&
      draft.until > Date.now() &&
      sameGeneration(draft.base.revision, viewer.revision)
    )
      return draft
  } catch {}
  return null
}
