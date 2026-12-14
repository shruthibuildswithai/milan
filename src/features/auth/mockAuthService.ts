import { logger } from '../../lib/logger'
import { normaliseIndianMobile } from './authValidation'
import type { AuthMode, AuthResult, SendCodeResult, SignedInUser, SignInMethod } from './types'

/**
 * Prototype-only stand-in for the real auth backend (Phase B).
 * Demo triggers, so every unhappy path can be tried in the preview:
 * - Sign up with an email containing "taken" → "already has an account".
 * - Log in with password "wrongpass" → wrong password.
 * - Phone code: 123456 works; any other code is rejected.
 * - Phone number 99999 99999 → code can't be sent.
 * - Being offline → offline message.
 */
export const DEMO_OTP_CODE = '123456'
export const DEMO_WRONG_PASSWORD = 'wrongpass'
export const DEMO_UNREACHABLE_PHONE = '9999999999'

let simulatedLatencyMs = 1200

/** Tests set this to 0 so they don't wait. */
export function setSimulatedAuthLatency(latencyMs: number): void {
  simulatedLatencyMs = latencyMs
}

const OFFLINE_MESSAGE = "You're offline. Check your connection and try again."

function wait(): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, simulatedLatencyMs))
}

function isOffline(): boolean {
  return typeof navigator !== 'undefined' && navigator.onLine === false
}

function createUser(displayName: string, signInMethod: SignInMethod, mode: AuthMode): SignedInUser {
  return {
    id: `demo-${signInMethod}-${Date.now().toString(36)}`,
    displayName,
    signInMethod,
    isNewAccount: mode === 'signup',
  }
}

function nameFromEmail(email: string): string {
  const localPart = email.split('@')[0] ?? 'there'
  const firstWord = localPart.split(/[._-]/)[0] ?? localPart
  return firstWord.charAt(0).toUpperCase() + firstWord.slice(1)
}

export interface EmailAuthRequest {
  readonly mode: AuthMode
  readonly name: string
  readonly email: string
  readonly password: string
}

export async function authenticateWithEmail(request: EmailAuthRequest): Promise<AuthResult> {
  const emailDomain = request.email.split('@')[1] ?? 'unknown'
  logger.info('auth.email.request', { mode: request.mode, emailDomain })
  await wait()
  if (isOffline()) {
    logger.warn('auth.email.offline', { mode: request.mode })
    return { isSuccess: false, message: OFFLINE_MESSAGE }
  }
  if (request.mode === 'signup' && request.email.toLowerCase().includes('taken')) {
    logger.warn('auth.email.account_exists', { emailDomain })
    return { isSuccess: false, message: 'This email already has an account. Log in instead.' }
  }
  if (request.mode === 'login' && request.password === DEMO_WRONG_PASSWORD) {
    logger.warn('auth.email.wrong_password', { emailDomain })
    return { isSuccess: false, message: "That email and password don't match. Try again." }
  }
  const displayName = request.mode === 'signup' ? request.name.trim() : nameFromEmail(request.email)
  logger.info('auth.email.success', { mode: request.mode })
  return { isSuccess: true, user: createUser(displayName, 'email', request.mode) }
}

export async function authenticateWithGoogle(mode: AuthMode): Promise<AuthResult> {
  logger.info('auth.google.request', { mode })
  await wait()
  if (isOffline()) {
    logger.warn('auth.google.offline', { mode })
    return { isSuccess: false, message: OFFLINE_MESSAGE }
  }
  logger.info('auth.google.success', { mode })
  return { isSuccess: true, user: createUser('Ananya', 'google', mode) }
}

export async function sendPhoneCode(rawPhoneNumber: string): Promise<SendCodeResult> {
  const phoneNumber = normaliseIndianMobile(rawPhoneNumber)
  logger.info('auth.phone.send_code.request', { lastDigits: phoneNumber.slice(-2) })
  await wait()
  if (isOffline()) {
    logger.warn('auth.phone.send_code.offline')
    return { isSuccess: false, message: OFFLINE_MESSAGE }
  }
  if (phoneNumber === DEMO_UNREACHABLE_PHONE) {
    logger.warn('auth.phone.send_code.failed', { lastDigits: phoneNumber.slice(-2) })
    return { isSuccess: false, message: "We couldn't send a code to this number. Check it and try again." }
  }
  logger.info('auth.phone.send_code.success', { lastDigits: phoneNumber.slice(-2) })
  return { isSuccess: true, maskedPhoneNumber: `+91 ••••• •${phoneNumber.slice(-4)}` }
}

export async function verifyPhoneCode(rawPhoneNumber: string, code: string, mode: AuthMode): Promise<AuthResult> {
  const phoneNumber = normaliseIndianMobile(rawPhoneNumber)
  logger.info('auth.phone.verify.request', { mode, lastDigits: phoneNumber.slice(-2) })
  await wait()
  if (isOffline()) {
    logger.warn('auth.phone.verify.offline')
    return { isSuccess: false, message: OFFLINE_MESSAGE }
  }
  if (code.trim() !== DEMO_OTP_CODE) {
    logger.warn('auth.phone.verify.wrong_code', { mode })
    return { isSuccess: false, message: "That code doesn't match. Check the SMS and try again." }
  }
  logger.info('auth.phone.verify.success', { mode })
  return { isSuccess: true, user: createUser('Riya', 'phone', mode) }
}
