import { routePaths } from '../../../app/routePaths'
import { PlaceholderPage } from '../../prototype/PlaceholderPage'

export function PremiumPage() {
  return (
    <PlaceholderPage
      title="Milan Premium"
      backFallbackPath={routePaths.profile}
      purpose="Explain what Premium adds."
      plannedContents={[
        'Unlimited link previews (Free has 3 a week)',
        'All looks per item (3–4 instead of 2)',
        '"Why it works" note on every result',
        'Retake or regenerate your avatar any time',
      ]}
    />
  )
}

export function DemoPersonaPage() {
  return (
    <PlaceholderPage
      title="Demo personas"
      backFallbackPath={routePaths.profile}
      purpose="Switch between demo users while testing the prototype."
      plannedContents={[
        'Ananya, 27, Bengaluru professional (Premium)',
        'Riya, 21, college student (Free, 1 preview left)',
        'Meera, 33, returning to work (Free)',
      ]}
    />
  )
}
