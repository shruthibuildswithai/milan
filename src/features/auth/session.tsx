import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { logger } from '../../lib/logger'
import { SessionContext } from './sessionContext'
import type { SignedInUser } from './types'

export interface SessionProviderProps {
  readonly children: ReactNode
  readonly initialUser?: SignedInUser | null
}

/**
 * Front-end-only session for the clickable prototype. Real sign-in (email, Google or phone OTP)
 * is verified on the server in Phase B; nothing here is trusted for security.
 */
export function SessionProvider({ children, initialUser = null }: SessionProviderProps) {
  const [user, setUser] = useState<SignedInUser | null>(initialUser)

  const signIn = useCallback((signedInUser: SignedInUser) => {
    logger.info('auth.session_started', {
      userId: signedInUser.id,
      signInMethod: signedInUser.signInMethod,
      isNewAccount: signedInUser.isNewAccount,
    })
    setUser(signedInUser)
  }, [])

  const signOut = useCallback(() => {
    logger.info('auth.session_ended')
    setUser(null)
  }, [])

  const value = useMemo(() => ({ user, isSignedIn: user !== null, signIn, signOut }), [user, signIn, signOut])
  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>
}
