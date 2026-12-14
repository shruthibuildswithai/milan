import { createContext } from 'react'
import type { SignedInUser } from './types'

export interface SessionState {
  readonly user: SignedInUser | null
  readonly isSignedIn: boolean
  readonly signIn: (user: SignedInUser) => void
  readonly signOut: () => void
}

export const SessionContext = createContext<SessionState | null>(null)
