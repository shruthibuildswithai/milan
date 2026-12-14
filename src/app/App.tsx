import { createBrowserRouter, createMemoryRouter, RouterProvider } from 'react-router'
import { SessionProvider } from '../features/auth/session'
import { UserScopedProviders } from './AppProviders'
import { appRoutes } from './routes'

/**
 * "memory" mode is used for the shareable preview build, which is hosted inside a frame
 * where the browser address bar can't be used for routing. Local development uses normal URLs.
 */
const isMemoryRouting = import.meta.env.VITE_ROUTER_MODE === 'memory'

const router = isMemoryRouting ? createMemoryRouter(appRoutes) : createBrowserRouter(appRoutes)

export function App() {
  return (
    <SessionProvider>
      <UserScopedProviders>
        <RouterProvider router={router} />
      </UserScopedProviders>
    </SessionProvider>
  )
}
