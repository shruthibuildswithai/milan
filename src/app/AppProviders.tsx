import type { ReactNode } from 'react'
import { AvatarProvider } from '../features/avatar/AvatarProvider'
import type { AvatarProfile } from '../features/avatar/types'
import { useSession } from '../features/auth/useSession'

export interface UserScopedProvidersProps {
  readonly children: ReactNode
  readonly initialAvatar?: AvatarProfile | null
}

/** State that belongs to one signed-in user. Keyed by user, so logging out clears it. */
export function UserScopedProviders({ children, initialAvatar = null }: UserScopedProvidersProps) {
  const { user } = useSession()
  return (
    <AvatarProvider key={user?.id ?? 'signed-out'} initialAvatar={initialAvatar}>
      {children}
    </AvatarProvider>
  )
}
