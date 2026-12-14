import { useCallback, useMemo, useState, type ReactNode } from 'react'
import { logger } from '../../lib/logger'
import { SessionContext } from './sessionContext'

export interface SessionProviderProps {
  readonly children: ReactNode
  readonly initialIsSignedIn?: boolean
}

/**
 * Front-end-only session for the clickable prototype. Real sign-in (email, Google or phone OTP)
 * is validated on the server in Phase B; nothing here is trusted for security.
 */
export function SessionProvider({ children, initialIsSignedIn = false }: SessionProviderProps) {
  const [isSignedIn, setIsSignedIn] = useState(initialIsSignedIn)

  const signIn = useCallback(() => {
    logger.info('auth.prototype_sign_in')
    setIsSignedIn(true)
  }, [])

  const signOut = useCallback(() => {
    logger.info('auth.prototype_sign_out')
    setIsSignedIn(false)
  }, [])

  const value = useMemo(() => ({ isSignedIn, signIn, signOut }), [isSignedIn, signIn, signOut])
  return <SessionContext.Provider value={value}>{children}</SessionContext.Provider>
}
