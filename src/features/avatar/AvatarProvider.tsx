import { useCallback, useEffect, useMemo, useState, type ReactNode } from 'react'
import { logger } from '../../lib/logger'
import { AvatarContext } from './avatarContext'
import type { AvatarProfile } from './types'

export interface AvatarProviderProps {
  readonly children: ReactNode
  readonly initialAvatar?: AvatarProfile | null
}

/**
 * Prototype avatar state, kept in memory only. The body photo itself is never stored here:
 * it stays on the device for the check and is released as soon as the avatar is made.
 */
export function AvatarProvider({ children, initialAvatar = null }: AvatarProviderProps) {
  const [avatar, setAvatar] = useState<AvatarProfile | null>(initialAvatar)
  const [hasGivenPhotoConsent, setHasGivenPhotoConsent] = useState(false)

  const givePhotoConsent = useCallback(() => {
    logger.info('avatar.consent.given')
    setHasGivenPhotoConsent(true)
  }, [])

  const saveAvatar = useCallback((nextAvatar: AvatarProfile) => {
    logger.info('avatar.saved', { source: nextAvatar.source, bodyShape: nextAvatar.bodyShape, heightCm: nextAvatar.heightCm })
    setAvatar(nextAvatar)
  }, [])

  // Release the on-device photo when it is replaced or the user logs out.
  useEffect(() => {
    const photoUrl = avatar?.photoUrl
    return () => {
      if (photoUrl !== undefined && typeof URL.revokeObjectURL === 'function') URL.revokeObjectURL(photoUrl)
    }
  }, [avatar?.photoUrl])

  const value = useMemo(
    () => ({ avatar, hasGivenPhotoConsent, givePhotoConsent, saveAvatar }),
    [avatar, hasGivenPhotoConsent, givePhotoConsent, saveAvatar],
  )
  return <AvatarContext.Provider value={value}>{children}</AvatarContext.Provider>
}
