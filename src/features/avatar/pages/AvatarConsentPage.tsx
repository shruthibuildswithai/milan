import { useId, useState } from 'react'
import { useNavigate } from 'react-router'
import { EyeOff, ShieldCheck, Trash2 } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { routePaths } from '../../../app/routePaths'
import { AppHeader, Button } from '../../../design-system/components'
import { logger } from '../../../lib/logger'
import { useAvatar } from '../useAvatar'

const privacyPromises: ReadonlyArray<{ readonly icon: LucideIcon; readonly text: string }> = [
  { icon: ShieldCheck, text: "Your photo is sent to Google's image AI only to make your avatar, and Milan doesn't keep it." },
  { icon: EyeOff, text: 'It is never shown publicly or shared with anyone.' },
  { icon: Trash2, text: 'You can delete your photo and avatar any time from Profile.' },
]

/** PRD: consent always comes before any body photo is uploaded. */
export function AvatarConsentPage() {
  const navigate = useNavigate()
  const { givePhotoConsent } = useAvatar()
  const checkboxId = useId()
  const errorId = useId()
  const [hasAgreed, setHasAgreed] = useState(false)
  const [showAgreementError, setShowAgreementError] = useState(false)

  const agreeAndContinue = () => {
    if (!hasAgreed) {
      setShowAgreementError(true)
      return
    }
    givePhotoConsent()
    void navigate(routePaths.avatarCreate)
  }

  const skipPhoto = () => {
    logger.info('avatar.consent.skipped_photo')
    void navigate(routePaths.avatarBasic)
  }

  return (
    <>
      <AppHeader title="Before we make your avatar" backFallbackPath={routePaths.home} />
      <div className="space-y-5 px-5 pb-10">
        <p className="text-base text-ink-700">
          Your avatar lets you see outfits on a body like yours. To make it, we need one full-body photo.
        </p>
        <ul className="space-y-3 rounded-[var(--radius-card)] bg-ivory-50 p-4 shadow-[var(--shadow-card)]">
          {privacyPromises.map(({ icon: Icon, text }) => (
            <li key={text} className="flex items-start gap-3 text-sm text-ink-900">
              <span aria-hidden="true" className="flex size-8 shrink-0 items-center justify-center rounded-full bg-plum-50 text-plum-700">
                <Icon className="size-4" />
              </span>
              <span className="pt-1.5">{text}</span>
            </li>
          ))}
        </ul>

        <div>
          <div className="flex items-start gap-3">
            <input
              id={checkboxId}
              type="checkbox"
              checked={hasAgreed}
              onChange={(event) => {
                setHasAgreed(event.target.checked)
                if (event.target.checked) setShowAgreementError(false)
              }}
              aria-invalid={showAgreementError}
              aria-describedby={showAgreementError ? errorId : undefined}
              className="mt-0.5 size-6 shrink-0 accent-plum-700"
            />
            <label htmlFor={checkboxId} className="text-sm text-ink-900">
              I agree that Milan can use my photo to create my avatar.
            </label>
          </div>
          {showAgreementError && (
            <p id={errorId} role="alert" className="mt-2 text-sm text-danger-700">
              Tick the box to continue, or make a basic avatar without a photo.
            </p>
          )}
        </div>

        <div className="space-y-2">
          <Button size="lg" isFullWidth onClick={agreeAndContinue}>
            Agree and continue
          </Button>
          <Button size="lg" variant="ghost" isFullWidth onClick={skipPhoto}>
            I'd rather not upload a photo
          </Button>
        </div>
      </div>
    </>
  )
}
