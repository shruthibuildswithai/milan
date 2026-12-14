import { UserRound } from 'lucide-react'
import { describeBasicAvatar } from '../describeAvatar'
import type { AvatarProfile } from '../types'

export interface AvatarViewProps {
  readonly avatar: AvatarProfile
  /** Start of the spoken label, e.g. "Your avatar". */
  readonly labelPrefix: string
  readonly className?: string
}

/**
 * Shows the user's avatar: the realistic AI image when there is one, otherwise the user's own photo,
 * otherwise a neutral placeholder with a summary of their choices (when AI wasn't available).
 */
export function AvatarView({ avatar, labelPrefix, className }: AvatarViewProps) {
  if (avatar.imageDataUri !== undefined) {
    const imageDescription = avatar.source === 'photo' ? 'made from your photo' : describeBasicAvatar(avatar)
    return <img src={avatar.imageDataUri} alt={`${labelPrefix}: realistic avatar, ${imageDescription}`} className={`${className ?? ''} object-contain`} />
  }
  if (avatar.photoUrl !== undefined) {
    return <img src={avatar.photoUrl} alt={`${labelPrefix}, from your photo`} className={`${className ?? ''} object-contain`} />
  }
  const description = describeBasicAvatar(avatar)
  return (
    <div role="img" aria-label={`${labelPrefix}: ${description}`} className={`${className ?? ''} flex flex-col items-center justify-center gap-3 px-6 text-center`}>
      <UserRound aria-hidden="true" className="size-28 text-plum-500" strokeWidth={0.9} />
      <p aria-hidden="true" className="text-sm font-semibold text-ink-900">Your realistic avatar is made from these choices</p>
      <p aria-hidden="true" className="text-xs text-ink-700">{description}</p>
    </div>
  )
}
