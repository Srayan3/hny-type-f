import { decryptLetter } from './crypto.js'

let hook = null // decrypted address, held in memory only

// Decrypts the webhook with the greeting password
export async function unlockHook(password) {
  try {
    const res = await fetch(`${import.meta.env.BASE_URL}letters/hook.json`, { cache: 'no-store' })
    hook = await decryptLetter(await res.json(), password, 'hook')
  } catch { /* no alerts, the site still works */ }
}

// Sends only the event and the time, never a password or letter text
export function notify(event) {
  if (!hook) return
  const body = new FormData()
  body.append('payload_json', JSON.stringify({ content: `${event} (${new Date().toLocaleString('en-GB', { timeZone: 'Asia/Dhaka' })}, Bangladesh time)` }))
  fetch(hook, { method: 'POST', body, keepalive: true }).catch(() => {})
}
