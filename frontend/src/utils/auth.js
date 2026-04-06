const STORAGE_KEY = 'aets_auth_v1'

export function setAuth({ token, user }) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify({ token, user }))
}

export function clearAuth() {
  localStorage.removeItem(STORAGE_KEY)
}

export function getAuth() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export function getAuthToken() {
  const auth = getAuth()
  return auth?.token || null
}

export function getAuthUser() {
  const auth = getAuth()
  return auth?.user || null
}

export function isRole(role) {
  const user = getAuthUser()
  return user?.role === role
}

