import { Navigate, Outlet, useLocation } from 'react-router'
import { logger } from '../../lib/logger'
import { useSession } from './useSession'

/** Every page except Welcome and Sign up needs a signed-in user. */
export function RequireSession() {
  const { isSignedIn } = useSession()
  const location = useLocation()
  if (!isSignedIn) {
    logger.info('auth.redirect_to_welcome', { fromPath: location.pathname })
    return <Navigate to="/welcome" replace />
  }
  return <Outlet />
}
