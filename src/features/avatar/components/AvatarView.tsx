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
 * Shows the user's avatar. Photo avatars show the user's own photo, so they look like a real person.
 * Basic avatars show a neutral placeholder until the realistic AI avatar is generated (Phase B).
 */
export function AvatarView({ avatar, labelPrefix, className }: AvatarViewProps) {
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
