import { routePaths } from '../../../app/routePaths'
import { PlaceholderPage } from '../../prototype/PlaceholderPage'

export function AvatarConsentPage() {
  return (
    <PlaceholderPage
      title="Before we make your avatar"
      backFallbackPath={routePaths.welcome}
      purpose="Ask for consent before any body photo is uploaded."
      plannedContents={[
        'Your photo is used only to make your avatar and is never shown publicly',
        'You can delete your photo and avatar any time from Profile',
        'Agree and continue',
      ]}
      links={[
        { label: 'Agree and continue', to: routePaths.avatarCreate },
        { label: "I'd rather not upload a photo", to: routePaths.avatarBasic },
      ]}
    />
  )
}

export function AvatarCreatePage() {
  return (
    <PlaceholderPage
      title="Create your avatar"
      backFallbackPath={routePaths.avatarConsent}
      purpose="Get a usable full-body photo and turn it into an avatar."
      plannedContents={[
        'Example silhouette with tips: stand straight, fitted clothes, good light, plain background',
        'Upload photo or Take photo',
        '"Creating your avatar…" shimmer, then preview with Retake and Looks good',
        'Inline tips and Retake if the photo is not usable',
      ]}
      links={[
        { label: 'Preview: looks good, go to Home', to: routePaths.home },
        { label: "I'd rather not upload a photo", to: routePaths.avatarBasic },
      ]}
    />
  )
}

export function AvatarBasicPage() {
  return (
    <PlaceholderPage
      title="Make a basic avatar"
      backFallbackPath={routePaths.avatarConsent}
      purpose="Build an avatar without a photo."
      plannedContents={['Body shape', 'Height', 'Skin tone']}
      links={[{ label: 'Preview: done, go to Home', to: routePaths.home }]}
    />
  )
}
