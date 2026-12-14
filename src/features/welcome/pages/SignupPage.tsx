import { useNavigate, useSearchParams } from 'react-router'
import { routePaths } from '../../../app/routePaths'
import { Button } from '../../../design-system/components'
import { useSession } from '../../auth/useSession'
import { PlaceholderPage } from '../../prototype/PlaceholderPage'

export function SignupPage() {
  const navigate = useNavigate()
  const [searchParams] = useSearchParams()
  const { signIn } = useSession()
  const isLogin = searchParams.get('mode') === 'login'

  const continueAsPreviewUser = () => {
    signIn()
    void navigate(isLogin ? routePaths.home : routePaths.avatarConsent)
  }

  return (
    <>
      <PlaceholderPage
        title={isLogin ? 'Log in' : 'Sign up'}
        backFallbackPath={routePaths.welcome}
        purpose="Create an account or log in to Milan."
        plannedContents={['Continue with email', 'Continue with Google', 'Continue with phone number (OTP)']}
      />
      <div className="px-5">
        <Button isFullWidth onClick={continueAsPreviewUser}>
          {isLogin ? 'Preview: log in as a demo user' : 'Preview: sign up as a demo user'}
        </Button>
      </div>
    </>
  )
}
