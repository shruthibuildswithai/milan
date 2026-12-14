/** Client-side checks for quick feedback. The server repeats every check in Phase B. */

export type FieldError = string | null

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/
const INDIAN_MOBILE_PATTERN = /^[6-9]\d{9}$/
const OTP_PATTERN = /^\d{6}$/
export const MINIMUM_PASSWORD_LENGTH = 8
export const OTP_LENGTH = 6

export function validateName(name: string): FieldError {
  return name.trim() === '' ? 'Enter your name.' : null
}

export function validateEmail(email: string): FieldError {
  const trimmedEmail = email.trim()
  if (trimmedEmail === '') return 'Enter your email address.'
  return EMAIL_PATTERN.test(trimmedEmail) ? null : 'Enter an email address like name@example.com.'
}

export function validatePassword(password: string, mode: 'signup' | 'login'): FieldError {
  if (password === '') return 'Enter your password.'
  if (mode === 'signup' && password.length < MINIMUM_PASSWORD_LENGTH) {
    return `Use at least ${MINIMUM_PASSWORD_LENGTH} characters.`
  }
  return null
}

/** Accepts "98765 43210", "+91 98765 43210" or "09876543210" and returns the 10 digits. */
export function normaliseIndianMobile(rawPhoneNumber: string): string {
  const digitsOnly = rawPhoneNumber.replace(/\D/g, '')
  if (digitsOnly.length === 12 && digitsOnly.startsWith('91')) return digitsOnly.slice(2)
  if (digitsOnly.length === 11 && digitsOnly.startsWith('0')) return digitsOnly.slice(1)
  return digitsOnly
}

export function validateIndianMobile(rawPhoneNumber: string): FieldError {
  if (rawPhoneNumber.trim() === '') return 'Enter your mobile number.'
  return INDIAN_MOBILE_PATTERN.test(normaliseIndianMobile(rawPhoneNumber))
    ? null
    : 'Enter a 10-digit Indian mobile number.'
}

export function validateOtp(code: string): FieldError {
  if (code.trim() === '') return 'Enter the 6-digit code.'
  return OTP_PATTERN.test(code.trim()) ? null : 'The code has 6 digits.'
}
