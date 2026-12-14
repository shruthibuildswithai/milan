import { bodyShapeOptions, findSkinTone, hairStyleOptions, labelFor } from './avatarOptions'
import type { AvatarProfile } from './types'

/** One line describing a basic avatar's choices, used for screen readers and the preview caption. */
export function describeBasicAvatar(avatar: Pick<AvatarProfile, 'bodyShape' | 'heightCm' | 'skinToneId' | 'faceAndHair'>): string {
  const parts = [
    `${labelFor(bodyShapeOptions, avatar.bodyShape)} shape`,
    `${avatar.heightCm} cm`,
    `${findSkinTone(avatar.skinToneId).label.toLowerCase()} skin tone`,
  ]
  if (avatar.faceAndHair !== undefined) parts.push(`${labelFor(hairStyleOptions, avatar.faceAndHair.hairStyle).toLowerCase()} hair`)
  return parts.join(', ')
}

