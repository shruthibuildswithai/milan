import { render } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { appRoutes } from '../app/routes'
import { SessionProvider } from '../features/auth/session'
import { demoTestUser } from './demoUser'

export interface RenderAppOptions {
  readonly isSignedIn?: boolean
}

/** Renders the real app routes at a given path, without a browser URL bar. */
export function renderAppAt(path: string, { isSignedIn = true }: RenderAppOptions = {}) {
  const router = createMemoryRouter(appRoutes, { initialEntries: [path] })
  return {
    router,
    ...render(
      <SessionProvider initialUser={isSignedIn ? demoTestUser : null}>
        <RouterProvider router={router} />
      </SessionProvider>,
    ),
  }
}
