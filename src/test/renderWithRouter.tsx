import { render } from '@testing-library/react'
import { createMemoryRouter, RouterProvider } from 'react-router'
import { UserScopedProviders } from '../app/AppProviders'
import { appRoutes } from '../app/routes'
import { SessionProvider } from '../features/auth/session'
import type { AvatarProfile } from '../features/avatar/types'
import { demoTestUser } from './demoUser'

export interface RenderAppOptions {
  readonly isSignedIn?: boolean
  readonly avatar?: AvatarProfile | null
}

/** Renders the real app routes at a given path, without a browser URL bar. */
export function renderAppAt(path: string, { isSignedIn = true, avatar = null }: RenderAppOptions = {}) {
  const router = createMemoryRouter(appRoutes, { initialEntries: [path] })
  return {
    router,
    ...render(
      <SessionProvider initialUser={isSignedIn ? demoTestUser : null}>
        <UserScopedProviders initialAvatar={avatar}>
          <RouterProvider router={router} />
        </UserScopedProviders>
      </SessionProvider>,
    ),
  }
}
