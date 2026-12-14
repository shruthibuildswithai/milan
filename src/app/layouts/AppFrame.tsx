import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import { logger } from '../../lib/logger'

/**
 * Outermost frame for every page: a centred phone-width column (390–430px on desktop),
 * a skip link and the main landmark. Logs each page view.
 */
export function AppFrame() {
  const location = useLocation()

  useEffect(() => {
    logger.info('navigation.page_view', { path: location.pathname })
  }, [location.pathname])

  return (
    <div className="min-h-dvh bg-ivory-200">
      <div className="relative mx-auto min-h-dvh w-full max-w-[430px] bg-ivory-100 shadow-[var(--shadow-card)] min-[431px]:min-w-[390px]">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-40 focus:rounded-full focus:bg-plum-700 focus:px-4 focus:py-2 focus:text-ivory-50"
        >
          Skip to content
        </a>
        <main id="main-content" tabIndex={-1} className="outline-none">
          <Outlet />
        </main>
      </div>
    </div>
  )
}
