import { useEffect, useState, type FormEvent } from 'react'
import { Button, InlineAlert, TextField } from '../../../design-system/components'
import { OTP_LENGTH, validateIndianMobile, validateOtp } from '../../auth/authValidation'
import { sendPhoneCode, verifyPhoneCode } from '../../auth/mockAuthService'
import type { AuthMode, SignedInUser } from '../../auth/types'

export const RESEND_WAIT_SECONDS = 30

export interface PhoneAuthFormProps {
  readonly mode: AuthMode
  readonly onSignedIn: (user: SignedInUser) => void
  readonly isDisabled: boolean
  readonly onBusyChange: (isBusy: boolean) => void
}

type PhoneStep = { readonly name: 'enter-number' } | { readonly name: 'enter-code'; readonly maskedPhoneNumber: string }

export function PhoneAuthForm({ mode, onSignedIn, isDisabled, onBusyChange }: PhoneAuthFormProps) {
  const [step, setStep] = useState<PhoneStep>({ name: 'enter-number' })
  const [phoneNumber, setPhoneNumber] = useState('')
  const [code, setCode] = useState('')
  const [fieldError, setFieldError] = useState<string | null>(null)
  const [formError, setFormError] = useState<string | null>(null)
  const [isWorking, setIsWorking] = useState(false)
  const [secondsUntilResend, setSecondsUntilResend] = useState(0)

  useEffect(() => {
    if (secondsUntilResend <= 0) return
    const timerId = window.setTimeout(() => setSecondsUntilResend((seconds) => seconds - 1), 1000)
    return () => window.clearTimeout(timerId)
  }, [secondsUntilResend])

  const runBusy = async <T,>(task: () => Promise<T>): Promise<T> => {
    setIsWorking(true)
    onBusyChange(true)
    try {
      return await task()
    } finally {
      setIsWorking(false)
      onBusyChange(false)
    }
  }

  const requestCode = async () => {
    setFormError(null)
    const result = await runBusy(() => sendPhoneCode(phoneNumber))
    if (!result.isSuccess) {
      setFormError(result.message)
      return
    }
    setCode('')
    setStep({ name: 'enter-code', maskedPhoneNumber: result.maskedPhoneNumber })
    setSecondsUntilResend(RESEND_WAIT_SECONDS)
  }

  const handleNumberSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const numberError = validateIndianMobile(phoneNumber)
    setFieldError(numberError)
    if (numberError !== null) return
    await requestCode()
  }

  const handleCodeSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const codeError = validateOtp(code)
    setFieldError(codeError)
    setFormError(null)
    if (codeError !== null) return
    const result = await runBusy(() => verifyPhoneCode(phoneNumber, code, mode))
    if (result.isSuccess) onSignedIn(result.user)
    else setFormError(result.message)
  }

  if (step.name === 'enter-number') {
    return (
      <form noValidate onSubmit={(event) => void handleNumberSubmit(event)} className="space-y-4" aria-label="Continue with phone">
        {formError !== null && <InlineAlert message={formError} />}
        <TextField
          label="Mobile number"
          hint="We'll text you a 6-digit code"
          type="tel"
          inputMode="tel"
          autoComplete="tel-national"
          inputPrefix="+91"
          value={phoneNumber}
          onChange={(event) => setPhoneNumber(event.target.value)}
          errorMessage={fieldError}
          disabled={isDisabled}
        />
        <Button type="submit" size="lg" isFullWidth isLoading={isWorking} loadingLabel="Sending code" disabled={isDisabled && !isWorking}>
          Send code
        </Button>
      </form>
    )
  }

  return (
    <form noValidate onSubmit={(event) => void handleCodeSubmit(event)} className="space-y-4" aria-label="Enter your code">
      <p className="text-sm text-ink-700">
        We sent a code to <span className="font-semibold text-ink-900">{step.maskedPhoneNumber}</span>.
      </p>
      {formError !== null && <InlineAlert message={formError} />}
      <TextField
        label="6-digit code"
        inputMode="numeric"
        autoComplete="one-time-code"
        maxLength={OTP_LENGTH}
        value={code}
        onChange={(event) => setCode(event.target.value.replace(/\D/g, ''))}
        errorMessage={fieldError}
        disabled={isDisabled}
        className="[&_input]:tracking-[0.5em]"
      />
      <Button type="submit" size="lg" isFullWidth isLoading={isWorking} loadingLabel="Checking code" disabled={isDisabled && !isWorking}>
        Verify
      </Button>
      <div className="flex items-center justify-between text-sm">
        <button
          type="button"
          className="min-h-11 font-semibold text-plum-700 underline-offset-4 hover:underline"
          onClick={() => {
            setStep({ name: 'enter-number' })
            setFieldError(null)
            setFormError(null)
          }}
          disabled={isDisabled}
        >
          Change number
        </button>
        {secondsUntilResend > 0 ? (
          <span className="text-ink-500">
            Resend in {secondsUntilResend}s
          </span>
        ) : (
          <button
            type="button"
            className="min-h-11 font-semibold text-plum-700 underline-offset-4 hover:underline"
            onClick={() => void requestCode()}
            disabled={isDisabled}
          >
            Resend code
          </button>
        )}
      </div>
    </form>
  )
}
