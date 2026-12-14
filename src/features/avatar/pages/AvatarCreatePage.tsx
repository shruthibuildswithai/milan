import { useRef, useState, type ChangeEvent } from 'react'
import { Navigate, useNavigate } from 'react-router'
import { Camera, CircleAlert, ImageUp, RotateCcw } from 'lucide-react'
import { routePaths } from '../../../app/routePaths'
import { AppHeader, Button } from '../../../design-system/components'
import { logger } from '../../../lib/logger'
import { AvatarCreatingState } from '../components/AvatarCreatingState'
import { AvatarView } from '../components/AvatarView'
import { PhotoTips } from '../components/PhotoTips'
import { createAvatarFromPhoto, type AvatarCreationOptions } from '../avatarService'
import { checkBodyPhoto, photoProblemMessages, type PhotoProblem } from '../mockAvatarService'
import type { AvatarProfile } from '../types'
import { useAvatar } from '../useAvatar'

type CreateStep =
  | { readonly name: 'choose' }
  | { readonly name: 'working'; readonly firstMessage: string }
  | { readonly name: 'photo-problem'; readonly problem: PhotoProblem }
  | { readonly name: 'generation-failed'; readonly message: string; readonly canContinueWithoutAi: boolean; readonly photo: File }
  | { readonly name: 'preview'; readonly avatar: AvatarProfile }

export function AvatarCreatePage() {
  const navigate = useNavigate()
  const { hasGivenPhotoConsent, saveAvatar } = useAvatar()
  const [step, setStep] = useState<CreateStep>({ name: 'choose' })
  const uploadInputRef = useRef<HTMLInputElement>(null)
  const cameraInputRef = useRef<HTMLInputElement>(null)

  if (!hasGivenPhotoConsent) {
    return <Navigate to={routePaths.avatarConsent} replace />
  }

  const generateFrom = async (photo: File, options: AvatarCreationOptions = {}) => {
    setStep({ name: 'working', firstMessage: 'Creating your avatar…' })
    const result = await createAvatarFromPhoto(photo, options)
    setStep(
      result.isSuccess
        ? { name: 'preview', avatar: result.avatar }
        : { name: 'generation-failed', message: result.message, canContinueWithoutAi: result.canContinueWithoutAi, photo },
    )
  }

  const handlePhotoChosen = async (event: ChangeEvent<HTMLInputElement>) => {
    const photo = event.target.files?.[0]
    event.target.value = ''
    if (photo === undefined) return
    setStep({ name: 'working', firstMessage: 'Checking your photo…' })
    const check = await checkBodyPhoto(photo)
    if (!check.isUsable) {
      setStep({ name: 'photo-problem', problem: check.problem })
      return
    }
    await generateFrom(photo)
  }

  const retake = () => {
    logger.info('avatar.retake')
    setStep({ name: 'choose' })
  }

  const acceptAvatar = (avatar: AvatarProfile) => {
    saveAvatar(avatar)
    void navigate(routePaths.home, { replace: true })
  }

  return (
    <>
      <AppHeader title="Create your avatar" backFallbackPath={routePaths.avatarConsent} />
      <div className="space-y-5 px-5 pb-10">
        {/* Hidden pickers: one for the gallery, one that opens the camera on phones. */}
        <input
          ref={uploadInputRef}
          type="file"
          accept="image/*"
          className="sr-only"
          tabIndex={-1}
          aria-hidden="true"
          data-testid="upload-photo-input"
          onChange={(event) => void handlePhotoChosen(event)}
        />
        <input
          ref={cameraInputRef}
          type="file"
          accept="image/*"
          capture="user"
          className="sr-only"
          tabIndex={-1}
          aria-hidden="true"
          data-testid="take-photo-input"
          onChange={(event) => void handlePhotoChosen(event)}
        />

        {step.name === 'choose' && (
          <>
            <PhotoTips />
            <div className="grid grid-cols-2 gap-3">
              <Button size="lg" leadingIcon={<ImageUp className="size-5" />} onClick={() => uploadInputRef.current?.click()}>
                Upload photo
              </Button>
              <Button size="lg" variant="secondary" leadingIcon={<Camera className="size-5" />} onClick={() => cameraInputRef.current?.click()}>
                Take photo
              </Button>
            </div>
            <Button size="lg" variant="ghost" isFullWidth onClick={() => void navigate(routePaths.avatarBasic)}>
              I'd rather not upload a photo
            </Button>
          </>
        )}

        {step.name === 'working' && <AvatarCreatingState firstMessage={step.firstMessage} />}

        {step.name === 'photo-problem' && (
          <>
            <div role="alert" className="flex items-start gap-3 rounded-[var(--radius-card)] bg-danger-50 p-4">
              <CircleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-danger-700" />
              <div>
                <p className="font-semibold text-danger-700">{photoProblemMessages[step.problem].title}</p>
                <p className="mt-1 text-sm text-ink-900">{photoProblemMessages[step.problem].tip}</p>
              </div>
            </div>
            <PhotoTips />
            <Button size="lg" isFullWidth leadingIcon={<RotateCcw className="size-5" />} onClick={retake}>
              Retake
            </Button>
          </>
        )}

        {step.name === 'generation-failed' && (
          <>
            <div role="alert" className="flex items-start gap-3 rounded-[var(--radius-card)] bg-danger-50 p-4">
              <CircleAlert aria-hidden="true" className="mt-0.5 size-5 shrink-0 text-danger-700" />
              <div>
                <p className="font-semibold text-danger-700">{step.message}</p>
                <p className="mt-1 text-sm text-ink-900">
                  {step.canContinueWithoutAi ? 'You can use your own photo as your avatar for now.' : 'Try again, or make a basic avatar without a photo.'}
                </p>
              </div>
            </div>
            <Button size="lg" isFullWidth onClick={() => void generateFrom(step.photo)}>
              Retry
            </Button>
            {step.canContinueWithoutAi && (
              <Button size="lg" variant="secondary" isFullWidth onClick={() => void generateFrom(step.photo, { isAiSkipped: true })}>
                Use my photo for now
              </Button>
            )}
            <Button size="lg" variant="secondary" isFullWidth onClick={() => void navigate(routePaths.avatarBasic)}>
              Make a basic avatar
            </Button>
          </>
        )}

        {step.name === 'preview' && (
          <>
            <h2 className="font-display text-xl font-semibold text-ink-900">Here's your avatar</h2>
            <div className="flex h-[52dvh] max-h-[460px] items-end justify-center rounded-[var(--radius-card)] bg-plum-50 pb-4">
              <AvatarView avatar={step.avatar} labelPrefix="Your new avatar" className="h-full max-w-full rounded-2xl" />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <Button size="lg" variant="secondary" leadingIcon={<RotateCcw className="size-5" />} onClick={retake}>
                Retake
              </Button>
              <Button size="lg" onClick={() => acceptAvatar(step.avatar)}>
                Looks good
              </Button>
            </div>
          </>
        )}
      </div>
    </>
  )
}
