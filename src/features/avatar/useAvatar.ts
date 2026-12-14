import { useContext } from 'react'
import { AvatarContext, type AvatarState } from './avatarContext'

export function useAvatar(): AvatarState {
  const avatarState = useContext(AvatarContext)
  if (avatarState === null) throw new Error('useAvatar must be used inside AvatarProvider.')
  return avatarState
}
