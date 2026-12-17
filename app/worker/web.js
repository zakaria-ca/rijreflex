import { handleAPI } from './api.js'

const security = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'same-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=()',
  'Content-Security-Policy':
    "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; connect-src 'self'; font-src 'self'; img-src 'self' data:; object-src 'none'; base-uri 'none'; form-action 'self'; frame-ancestors 'none'",
  'X-Frame-Options': 'DENY',
  'Cache-Control': 'no-store',
}
function serve(request, assets, path) {
  if (!['GET', 'HEAD'].includes(request.method))
    return new Response(null, { status: 405, headers: { Allow: 'GET, HEAD' } })
  const key = path === '/' ? '/index.html' : path
  if (!Object.hasOwn(assets, key)) return new Response('Pagina niet gevonden.', { status: 404 })
  const [type, data] = assets[key]
  const bytes = request.method === 'HEAD' ? null : Uint8Array.from(atob(data), (c) => c.charCodeAt(0))
  return new Response(bytes, {
    headers: {
      'Content-Type': type,
      'Cache-Control': key.startsWith('/assets/') ? 'public, max-age=31536000, immutable' : 'no-cache',
    },
  })
}
export async function respond(request, db, assets) {
  const path = new URL(request.url).pathname
  let response
  try {
    response = path.startsWith('/api/') ? await handleAPI(request, db) : serve(request, assets, path)
  } catch {
    response = Response.json(
      { error: 'Opslaan of ophalen lukt nu niet. Probeer het opnieuw.' },
      { status: 503 },
    )
  }
  for (const [k, v] of Object.entries(security)) {
    if (!response.headers.has(k)) response.headers.set(k, v)
  }
  return response
}
