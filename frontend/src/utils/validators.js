export function isValidEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(String(email || '').trim())
}

export function validatePassword(pw) {
  const s = String(pw || '')
  const okLen = s.length >= 6
  const okUpper = /[A-Z]/.test(s)
  const okNum = /\d/.test(s)
  return {
    ok: okLen && okUpper && okNum,
    okLen,
    okUpper,
    okNum,
  }
}

