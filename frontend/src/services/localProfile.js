const KEY = 'skillora-demo-profile'

export function readProfile() {
  try {
    const value = JSON.parse(localStorage.getItem(KEY) || 'null')
    return value && typeof value.name === 'string' && typeof value.email === 'string' ? value : null
  } catch {
    return null
  }
}

export function writeProfile({ name, email, city, interest }) {
  localStorage.setItem(KEY, JSON.stringify({ name, email, city, interest }))
}
