import { screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { afterEach, beforeAll, describe, expect, it, vi } from 'vitest'
import { renderAppAt } from '../../test/renderWithRouter'
import { setSimulatedAuthLatency } from '../auth/mockAuthService'

beforeAll(() => setSimulatedAuthLatency(0))
afterEach(() => vi.restoreAllMocks())

const signedOut = { isSignedIn: false } as const

describe('Welcome', () => {
  it('Build my wardrobe opens sign up; I have an account opens log in', async () => {
    renderAppAt('/welcome', signedOut)
    await userEvent.click(await screen.findByRole('button', { name: 'Build my wardrobe' }))
    expect(await screen.findByRole('heading', { level: 1, name: 'Create your account' })).toBeInTheDocument()
    await userEvent.click(screen.getByRole('button', { name: 'Back' }))
    await userEvent.click(await screen.findByRole('button', { name: 'I have an account' }))
    expect(await screen.findByRole('heading', { level: 1, name: 'Welcome back' })).toBeInTheDocument()
  })
})

describe('Sign up with email', () => {
  it('shows field errors and does not submit an empty form', async () => {
    const { router } = renderAppAt('/signup', signedOut)
    await userEvent.click(await screen.findByRole('button', { name: 'Create account' }))
    expect(screen.getByText('Enter your name.')).toBeInTheDocument()
    expect(screen.getByText('Enter your email address.')).toBeInTheDocument()
    expect(screen.getByText('Enter your password.')).toBeInTheDocument()
    expect(screen.getByLabelText('Email')).toHaveAttribute('aria-invalid', 'true')
    expect(router.state.location.pathname).toBe('/signup')
  })

  it('asks for a longer password on sign up', async () => {
    renderAppAt('/signup', signedOut)
    await userEvent.type(await screen.findByLabelText('Password'), 'short')
    await userEvent.click(screen.getByRole('button', { name: 'Create account' }))
    expect(screen.getByText('Use at least 8 characters.')).toBeInTheDocument()
  })

  it('creates the account and goes to avatar consent', async () => {
    const { router } = renderAppAt('/signup', signedOut)
    await userEvent.type(await screen.findByLabelText('Your name'), 'Ananya')
    await userEvent.type(screen.getByLabelText('Email'), 'ananya@example.com')
    await userEvent.type(screen.getByLabelText('Password'), 'wardrobe123')
    await userEvent.click(screen.getByRole('button', { name: 'Create account' }))
    expect(await screen.findByRole('heading', { level: 1, name: 'Before we make your avatar' })).toBeInTheDocument()
    expect(router.state.location.pathname).toBe('/avatar/consent')
  })

  it('explains when the email already has an account', async () => {
    renderAppAt('/signup', signedOut)
    await userEvent.type(await screen.findByLabelText('Your name'), 'Meera')
    await userEvent.type(screen.getByLabelText('Email'), 'taken@example.com')
    await userEvent.type(screen.getByLabelText('Password'), 'wardrobe123')
    await userEvent.click(screen.getByRole('button', { name: 'Create account' }))
    expect(await screen.findByRole('alert')).toHaveTextContent('This email already has an account. Log in instead.')
  })

  it('shows an offline message when there is no connection', async () => {
    vi.spyOn(navigator, 'onLine', 'get').mockReturnValue(false)
    renderAppAt('/signup', signedOut)
    await userEvent.type(await screen.findByLabelText('Your name'), 'Meera')
    await userEvent.type(screen.getByLabelText('Email'), 'meera@example.com')
    await userEvent.type(screen.getByLabelText('Password'), 'wardrobe123')
    await userEvent.click(screen.getByRole('button', { name: 'Create account' }))
    expect(await screen.findByRole('alert')).toHaveTextContent("You're offline")
  })
})

describe('Log in', () => {
  it('logs in with email and goes Home', async () => {
    const { router } = renderAppAt('/signup?mode=login', signedOut)
    await userEvent.type(await screen.findByLabelText('Email'), 'ananya@example.com')
    await userEvent.type(screen.getByLabelText('Password'), 'anything')
    await userEvent.click(screen.getByRole('button', { name: 'Log in' }))
    await screen.findByRole('navigation', { name: 'Main' })
    expect(router.state.location.pathname).toBe('/home')
  })

  it('shows a wrong-password message', async () => {
    renderAppAt('/signup?mode=login', signedOut)
    await userEvent.type(await screen.findByLabelText('Email'), 'ananya@example.com')
    await userEvent.type(screen.getByLabelText('Password'), 'wrongpass')
    await userEvent.click(screen.getByRole('button', { name: 'Log in' }))
    expect(await screen.findByRole('alert')).toHaveTextContent("That email and password don't match")
  })

  it('switches between log in and sign up', async () => {
    renderAppAt('/signup?mode=login', signedOut)
    await userEvent.click(await screen.findByRole('link', { name: 'Create an account' }))
    expect(await screen.findByRole('heading', { level: 1, name: 'Create your account' })).toBeInTheDocument()
  })
})

describe('Google', () => {
  it('signs up with Google and goes to avatar consent', async () => {
    const { router } = renderAppAt('/signup', signedOut)
    await userEvent.click(await screen.findByRole('button', { name: 'Continue with Google' }))
    await screen.findByRole('heading', { level: 1, name: 'Before we make your avatar' })
    expect(router.state.location.pathname).toBe('/avatar/consent')
  })
})

describe('Phone OTP', () => {
  async function openPhoneForm() {
    await userEvent.click(await screen.findByRole('button', { name: 'Phone' }))
    expect(screen.getByRole('button', { name: 'Phone' })).toHaveAttribute('aria-pressed', 'true')
  }

  it('rejects a number that is not a 10-digit Indian mobile', async () => {
    renderAppAt('/signup', signedOut)
    await openPhoneForm()
    await userEvent.type(screen.getByLabelText('Mobile number'), '12345')
    await userEvent.click(screen.getByRole('button', { name: 'Send code' }))
    expect(screen.getByText('Enter a 10-digit Indian mobile number.')).toBeInTheDocument()
  })

  it('shows an error when the code cannot be sent', async () => {
    renderAppAt('/signup', signedOut)
    await openPhoneForm()
    await userEvent.type(screen.getByLabelText('Mobile number'), '99999 99999')
    await userEvent.click(screen.getByRole('button', { name: 'Send code' }))
    expect(await screen.findByRole('alert')).toHaveTextContent("We couldn't send a code")
  })

  it('rejects a wrong code, then accepts the right one', async () => {
    const { router } = renderAppAt('/signup', signedOut)
    await openPhoneForm()
    await userEvent.type(screen.getByLabelText('Mobile number'), '+91 98765 43210')
    await userEvent.click(screen.getByRole('button', { name: 'Send code' }))
    expect(await screen.findByText('+91 ••••• •3210')).toBeInTheDocument()
    expect(screen.getByText(/Resend in \d+s/)).toBeInTheDocument()

    const codeInput = screen.getByLabelText('6-digit code')
    await userEvent.type(codeInput, '000000')
    await userEvent.click(screen.getByRole('button', { name: 'Verify' }))
    expect(await screen.findByRole('alert')).toHaveTextContent("That code doesn't match")

    await userEvent.clear(codeInput)
    await userEvent.type(codeInput, '123456')
    await userEvent.click(screen.getByRole('button', { name: 'Verify' }))
    await screen.findByRole('heading', { level: 1, name: 'Before we make your avatar' })
    expect(router.state.location.pathname).toBe('/avatar/consent')
  })

  it('lets you change the number', async () => {
    renderAppAt('/signup', signedOut)
    await openPhoneForm()
    await userEvent.type(screen.getByLabelText('Mobile number'), '9876543210')
    await userEvent.click(screen.getByRole('button', { name: 'Send code' }))
    await userEvent.click(await screen.findByRole('button', { name: 'Change number' }))
    expect(screen.getByLabelText('Mobile number')).toHaveValue('9876543210')
  })
})
