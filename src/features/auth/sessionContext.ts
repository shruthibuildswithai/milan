import { createContext } from 'react'

export interface SessionState {
  readonly isSignedIn: boolean
  readonly signIn: () => void
  readonly signOut: () => void
}

export const SessionContext = createContext<SessionState | null>(null)
