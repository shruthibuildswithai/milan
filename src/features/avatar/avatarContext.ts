import { createContext } from 'react'
import type { AvatarProfile } from './types'

export interface AvatarState {
  readonly avatar: AvatarProfile | null
  readonly hasGivenPhotoConsent: boolean
  readonly givePhotoConsent: () => void
  readonly saveAvatar: (avatar: AvatarProfile) => void
}

export const AvatarContext = createContext<AvatarState | null>(null)
