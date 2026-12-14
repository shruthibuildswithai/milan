import { useContext } from 'react'
import { SessionContext, type SessionState } from './sessionContext'

export function useSession(): SessionState {
  const session = useContext(SessionContext)
  if (session === null) {
    throw new Error('useSession must be used inside SessionProvider.')
  }
  return session
}
