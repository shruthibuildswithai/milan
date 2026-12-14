import { useState, type FormEvent } from 'react'
import { Button, InlineAlert, TextField } from '../../../design-system/components'
import { validateEmail, validateName, validatePassword, MINIMUM_PASSWORD_LENGTH } from '../../auth/authValidation'
import { authenticateWithEmail } from '../../auth/mockAuthService'
import type { AuthMode, SignedInUser } from '../../auth/types'

export interface EmailAuthFormProps {
  readonly mode: AuthMode
  readonly onSignedIn: (user: SignedInUser) => void
  readonly isDisabled: boolean
  readonly onBusyChange: (isBusy: boolean) => void
}

interface EmailFieldErrors {
  readonly name: string | null
  readonly email: string | null
  readonly password: string | null
}

const noFieldErrors: EmailFieldErrors = { name: null, email: null, password: null }

export function EmailAuthForm({ mode, onSignedIn, isDisabled, onBusyChange }: EmailAuthFormProps) {
  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [password, setPassword] = useState('')
  const [fieldErrors, setFieldErrors] = useState<EmailFieldErrors>(noFieldErrors)
  const [formError, setFormError] = useState<string | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const isSignup = mode === 'signup'

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const nextFieldErrors: EmailFieldErrors = {
      name: isSignup ? validateName(name) : null,
      email: validateEmail(email),
      password: validatePassword(password, mode),
    }
    setFieldErrors(nextFieldErrors)
    setFormError(null)
    if (nextFieldErrors.name !== null || nextFieldErrors.email !== null || nextFieldErrors.password !== null) return

    setIsSubmitting(true)
    onBusyChange(true)
    const result = await authenticateWithEmail({ mode, name, email: email.trim(), password })
    setIsSubmitting(false)
    onBusyChange(false)
    if (result.isSuccess) onSignedIn(result.user)
    else setFormError(result.message)
  }

  return (
    <form noValidate onSubmit={(event) => void handleSubmit(event)} className="space-y-4" aria-label={isSignup ? 'Sign up with email' : 'Log in with email'}>
      {formError !== null && <InlineAlert message={formError} />}
      {isSignup && (
        <TextField
          label="Your name"
          autoComplete="given-name"
          value={name}
          onChange={(event) => setName(event.target.value)}
          errorMessage={fieldErrors.name}
          disabled={isDisabled}
        />
      )}
      <TextField
        label="Email"
        type="email"
        inputMode="email"
        autoComplete="email"
        value={email}
        onChange={(event) => setEmail(event.target.value)}
        errorMessage={fieldErrors.email}
        disabled={isDisabled}
      />
      <TextField
        label="Password"
        type="password"
        autoComplete={isSignup ? 'new-password' : 'current-password'}
        {...(isSignup ? { hint: `At least ${MINIMUM_PASSWORD_LENGTH} characters` } : {})}
        value={password}
        onChange={(event) => setPassword(event.target.value)}
        errorMessage={fieldErrors.password}
        disabled={isDisabled}
      />
      <Button
        type="submit"
        size="lg"
        isFullWidth
        isLoading={isSubmitting}
        loadingLabel={isSignup ? 'Creating your account' : 'Logging you in'}
        disabled={isDisabled && !isSubmitting}
      >
        {isSignup ? 'Create account' : 'Log in'}
      </Button>
    </form>
  )
}
