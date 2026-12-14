import { useEffect } from 'react'
import { Outlet, useLocation } from 'react-router'
import { logger } from '../lib/logger'
import { BottomNav } from './BottomNav'

/** Page frame shared by every screen: skip link, main content area and bottom navigation. */
export function AppShell() {
  const location = useLocation()

  useEffect(() => {
    logger.info('navigation.page_view', { path: location.pathname })
  }, [location.pathname])

  return (
    <div className="mx-auto min-h-dvh max-w-md bg-ivory-100">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-4 focus:z-30 focus:rounded-full focus:bg-plum-700 focus:px-4 focus:py-2 focus:text-ivory-50"
      >
        Skip to content
      </a>
      <main id="main-content" tabIndex={-1} className="pb-28 outline-none">
        <Outlet />
      </main>
      <BottomNav />
    </div>
  )
}
