import { useEffect, useState } from 'react'
import { initial } from './practice.js'
import { safeProgress } from './progress.js'

export const guestKey = 'rijreflex-guest-v1'
const temporary =
  'Deze browser kan je voortgang niet bewaren. Houd dit tabblad open om verder te oefenen.'
const changed = 'Je voortgang is gewijzigd in een ander tabblad. De les is bijgewerkt.'

// A refused Web Lock must not disable practising. Never repeat an operation that already ran.
async function exclusive(operation) {
  let entered = false
  try {
    if (globalThis.navigator?.locks) {
      return await navigator.locks.request(guestKey, () => {
        entered = true
        return operation()
      })
    }
  } catch (error) {
    if (entered) throw error
  }
  return operation()
}

function read(storage) {
  let raw
  try {
    raw = storage().getItem(guestKey)
    return { raw, value: safeProgress(JSON.parse(raw)) }
  } catch {
    // undefined means access was denied. null really means the key was removed.
    return { raw, value: initial }
  }
}

export function guestStore(storage = () => localStorage) {
  let memory = null
  function current() {
    const disk = read(storage)
    if (memory && disk.raw === null && memory.raw != null) memory = null
    return { ...disk, value: memory?.value ?? disk.value }
  }
  return {
    value: () => current().value,
    save(change, previous, active = () => true) {
      return exclusive(() => {
        if (!active()) return
        const { raw, value } = current()
        const latest = raw === undefined && !memory ? previous : value
        const cleared = previous.started !== null && latest.started === null
        const next = typeof change !== 'function' ? change : cleared ? null : change(latest)
        if (!next) return { value: latest, message: changed, reset: true }
        try {
          if (next.started === null) storage().removeItem(guestKey)
          else if (raw === undefined || (memory && memory.raw !== raw)) {
            // Never replace another tab's newer work with a temporary copy.
            memory ??= { raw }
            memory.value = next
            return { value: next, message: temporary }
          } else storage().setItem(guestKey, JSON.stringify(next))
          memory = null
          return { value: next, message: '' }
        } catch {
          memory = { raw, value: next }
          return { value: next, message: temporary }
        }
      })
    },
    removeImported(snapshot) {
      return exclusive(() => {
        const { raw, value } = current()
        if (JSON.stringify(value) !== JSON.stringify(snapshot)) return false
        const unchanged = !memory || raw === memory.raw
        memory = null
        if (!unchanged || raw === undefined) return false
        try {
          storage().removeItem(guestKey)
          return true
        } catch {
          return false
        }
      })
    },
  }
}

export function useGuest(open, warn, enabled = true) {
  const [guest] = useState(guestStore)
  const [progress, set] = useState(guest.value)
  const [reset, resetSession] = useState(0)
  useEffect(() => {
    if (!enabled) return
    function refresh(event) {
      if (event.key !== guestKey && event.key !== null) return
      const next = guest.value()
      set(next)
      if (next.started === null) {
        open('')
        warn('')
        resetSession((x) => x + 1)
      }
    }
    window.addEventListener('storage', refresh)
    return () => window.removeEventListener('storage', refresh)
  }, [enabled, guest, open, warn])
  async function saveGuest(change, active = () => true) {
    const result = await guest.save(change, progress, active)
    if (!result || !active()) return false
    set(result.value)
    warn(result.message)
    if (result.reset) resetSession((x) => x + 1)
    return !result.reset
  }
  return { guest, progress, set, reset, resetSession, saveGuest }
}
