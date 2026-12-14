import type { RouteObject } from 'react-router'
import { AppShell } from './AppShell'
import { RouteErrorPage } from './RouteErrorPage'
import { HomePage } from '../features/home/pages/HomePage'
import { WardrobePage } from '../features/wardrobe/pages/WardrobePage'
import { TryItPage } from '../features/try-it/pages/TryItPage'
import { SavedOutfitsPage } from '../features/saved/pages/SavedOutfitsPage'
import { ProfilePage } from '../features/profile/pages/ProfilePage'
import { DesignKitPage } from '../features/design-kit/pages/DesignKitPage'
import { NotFoundPage } from '../features/not-found/pages/NotFoundPage'

export const appRoutes: RouteObject[] = [
  {
    path: '/',
    element: <AppShell />,
    errorElement: <RouteErrorPage />,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'wardrobe', element: <WardrobePage /> },
      { path: 'try', element: <TryItPage /> },
      { path: 'saved', element: <SavedOutfitsPage /> },
      { path: 'profile', element: <ProfilePage /> },
      { path: 'design-kit', element: <DesignKitPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]
