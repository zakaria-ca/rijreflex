// Alleen binnen de Sites Worker. De Sites-gateway verzorgt de sessie en de identiteit.
// De e-mail is geen sleutel of autorisatiebewijs en komt nooit in de voortgangstabel.
export async function getChatGPTUser(request) {
  const id = request.headers.get('oai-authenticated-user-id')
  if (!id || id.length > 512 || /[\s,]/.test(id)) return null
  const hash = await crypto.subtle.digest('SHA-256', new TextEncoder().encode('rijreflex-v1\0' + id))
  const actor = Array.from(new Uint8Array(hash), (b) => b.toString(16).padStart(2, '0')).join('')
  const email = request.headers.get('oai-authenticated-user-email')
  const valid = email && email.length <= 254 && /^[^\s,<>@]+@[^\s,<>@]+\.[^\s,<>@]+$/.test(email)
  return { actor, email: valid ? email : null }
}
