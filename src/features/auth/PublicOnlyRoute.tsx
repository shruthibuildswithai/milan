import { useState } from 'react'
import { Navigate, Outlet } from 'react-router'
import { routePaths } from '../../app/routePaths'
import { useSession } from './useSession'

/**
 * Welcome and Sign up are for signed-out visitors: anyone already signed in when they arrive goes Home.
 * Only the state on arrival counts, so finishing sign-up here can still continue to avatar creation.
 */
export function PublicOnlyRoute() {
  const { isSignedIn } = useSession()
  const [wasSignedInOnArrival] = useState(isSignedIn)
  return wasSignedInOnArrival ? <Navigate to={routePaths.home} replace /> : <Outlet />
}
