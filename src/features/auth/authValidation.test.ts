import { describe, expect, it } from 'vitest'
import { normaliseIndianMobile, validateEmail, validateIndianMobile, validateOtp, validatePassword } from './authValidation'

describe('auth validation', () => {
  it('checks email format', () => {
    expect(validateEmail('ananya@example.com')).toBeNull()
    expect(validateEmail('ananya@')).toBe('Enter an email address like name@example.com.')
  })

  it('only enforces password length on sign up', () => {
    expect(validatePassword('short', 'signup')).toBe('Use at least 8 characters.')
    expect(validatePassword('short', 'login')).toBeNull()
  })

  it.each(['9876543210', '+91 98765 43210', '09876543210', '98765-43210'])('accepts the mobile %s', (input) => {
    expect(validateIndianMobile(input)).toBeNull()
    expect(normaliseIndianMobile(input)).toBe('9876543210')
  })

  it.each(['5876543210', '98765', '+1 415 555 0100'])('rejects the mobile %s', (input) => {
    expect(validateIndianMobile(input)).toBe('Enter a 10-digit Indian mobile number.')
  })

  it('checks the OTP has 6 digits', () => {
    expect(validateOtp('123456')).toBeNull()
    expect(validateOtp('12345')).toBe('The code has 6 digits.')
  })
})
