import { useEffect } from 'react'
import { isRouteErrorResponse, useRouteError } from 'react-router'
import { ErrorState } from '../design-system/components'
import { logger } from '../lib/logger'

/** Catches unexpected errors on any page so the user never sees a blank screen. */
export function RouteErrorPage() {
  const routeError: unknown = useRouteError()

  useEffect(() => {
    const message = isRouteErrorResponse(routeError)
      ? `${routeError.status} ${routeError.statusText}`
      : routeError instanceof Error
        ? routeError.message
        : 'Unknown error'
    logger.error('route.error', { message })
  }, [routeError])

  return (
    <div className="min-h-dvh bg-ivory-200">
      <main className="mx-auto flex min-h-dvh max-w-[430px] items-center justify-center bg-ivory-100">
        <ErrorState
          description="This page couldn't load. Your wardrobe is safe. Please try again."
          onRetry={() => window.location.reload()}
        />
      </main>
    </div>
  )
}
