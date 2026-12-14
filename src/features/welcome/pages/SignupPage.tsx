import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router'
import { routePaths } from '../../../app/routePaths'
import { AppHeader, Button, InlineAlert } from '../../../design-system/components'
import { authenticateWithGoogle } from '../../auth/mockAuthService'
import type { AuthMode, SignedInUser } from '../../auth/types'
import { useSession } from '../../auth/useSession'
import { EmailAuthForm } from '../components/EmailAuthForm'
import { GoogleIcon } from '../components/GoogleIcon'
import { PhoneAuthForm } from '../components/PhoneAuthForm'
import { PrototypeTips } from '../components/PrototypeTips'
import { SignInMethodToggle, type FormSignInMethod } from '../components/SignInMethodToggle'
import { authPathFor } from '../authPaths'

/** Sign up and Log in share one screen (PRD: email, Google or phone OTP). */
export function SignupPage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { signIn } = useSession()
  const mode: AuthMode = searchParams.get('mode') === 'login' ? 'login' : 'signup'
  const isSignup = mode === 'signup'

  const [formMethod, setFormMethod] = useState<FormSignInMethod>('email')
  const [isBusy, setIsBusy] = useState(false)
  const [isGoogleLoading, setIsGoogleLoading] = useState(false)
  const [googleError, setGoogleError] = useState<string | null>(null)

  const completeSignIn = (user: SignedInUser) => {
    signIn(user)
    // New accounts go on to make an avatar; returning users go straight Home.
    void navigate(user.isNewAccount ? routePaths.avatarConsent : routePaths.home, { replace: true })
  }

  const continueWithGoogle = async () => {
    setGoogleError(null)
    setIsGoogleLoading(true)
    setIsBusy(true)
    const result = await authenticateWithGoogle(mode)
    setIsGoogleLoading(false)
    setIsBusy(false)
    if (result.isSuccess) completeSignIn(result.user)
    else setGoogleError(result.message)
  }

  return (
    <>
      <AppHeader title={isSignup ? 'Create your account' : 'Welcome back'} backFallbackPath={routePaths.welcome} />
      <div className="space-y-5 px-5 pb-10">
        <p className="text-sm text-ink-700">
          {isSignup ? 'Start your wardrobe in under a minute.' : 'Log in to see your wardrobe and saved looks.'}
        </p>

        {googleError !== null && <InlineAlert message={googleError} />}
        <Button
          variant="secondary"
          size="lg"
          isFullWidth
          leadingIcon={<GoogleIcon />}
          isLoading={isGoogleLoading}
          loadingLabel="Connecting to Google"
          disabled={isBusy && !isGoogleLoading}
          onClick={() => void continueWithGoogle()}
          className="ring-ivory-300 text-ink-900"
        >
          Continue with Google
        </Button>

        <div className="flex items-center gap-3 text-xs text-ink-500" aria-hidden="true">
          <span className="h-px flex-1 bg-ivory-300" />
          or
          <span className="h-px flex-1 bg-ivory-300" />
        </div>

        <SignInMethodToggle selectedMethod={formMethod} onSelect={setFormMethod} isDisabled={isBusy} />

        {formMethod === 'email' ? (
          <EmailAuthForm key={`email-${mode}`} mode={mode} onSignedIn={completeSignIn} isDisabled={isBusy} onBusyChange={setIsBusy} />
        ) : (
          <PhoneAuthForm key={`phone-${mode}`} mode={mode} onSignedIn={completeSignIn} isDisabled={isBusy} onBusyChange={setIsBusy} />
        )}

        <p className="text-center text-sm text-ink-700">
          {isSignup ? 'Already have an account? ' : 'New to Milan? '}
          <Link
            to={authPathFor(isSignup ? 'login' : 'signup')}
            replace
            className="inline-flex min-h-11 items-center font-semibold text-plum-700 underline underline-offset-4"
          >
            {isSignup ? 'Log in' : 'Create an account'}
          </Link>
        </p>

        <p className="text-center text-xs text-ink-500">
          By continuing you agree to Milan's Terms and Privacy Policy. Your photos are never shared.
        </p>

        <PrototypeTips />
      </div>
    </>
  )
}
