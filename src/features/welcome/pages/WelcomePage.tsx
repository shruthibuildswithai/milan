import { useNavigate } from 'react-router'
import { routePaths } from '../../../app/routePaths'
import { Button, MilanLogo } from '../../../design-system/components'

export function WelcomePage() {
  const navigate = useNavigate()
  return (
    <div className="flex min-h-dvh flex-col px-6 pb-10 pt-24">
      <div className="flex flex-1 flex-col items-center text-center">
        <h1>
          <MilanLogo size="xl" />
        </h1>
        <p className="mt-4 font-display text-lg italic text-ink-700">Know how it looks with your wardrobe, before you buy.</p>
      </div>
      <div className="flex flex-col gap-3">
        <Button size="lg" isFullWidth onClick={() => void navigate(routePaths.signup)}>
          Build my wardrobe
        </Button>
        <Button size="lg" variant="ghost" isFullWidth onClick={() => void navigate(`${routePaths.signup}?mode=login`)}>
          I have an account
        </Button>
      </div>
    </div>
  )
}
