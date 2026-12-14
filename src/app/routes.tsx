import { Navigate, type RouteObject } from 'react-router'
import { PublicOnlyRoute } from '../features/auth/PublicOnlyRoute'
import { RequireSession } from '../features/auth/RequireSession'
import { AvatarBasicPage } from '../features/avatar/pages/AvatarBasicPage'
import { AvatarConsentPage } from '../features/avatar/pages/AvatarConsentPage'
import { AvatarCreatePage } from '../features/avatar/pages/AvatarCreatePage'
import { DesignKitPage } from '../features/design-kit/pages/DesignKitPage'
import { HomePage } from '../features/home/pages/HomePage'
import { NotFoundPage } from '../features/not-found/pages/NotFoundPage'
import { ProfilePage } from '../features/profile/pages/ProfilePage'
import { DemoPersonaPage, PremiumPage } from '../features/profile/pages/ProfileSubPages'
import { SavedLookPage, SavedPage } from '../features/saved/pages/SavedPage'
import { TryResultPage } from '../features/try-it/pages/TryResultPage'
import { WardrobePage } from '../features/wardrobe/pages/WardrobePage'
import { WardrobeAddPage, WardrobeItemPage } from '../features/wardrobe/pages/WardrobeSubPages'
import { SignupPage } from '../features/welcome/pages/SignupPage'
import { WelcomePage } from '../features/welcome/pages/WelcomePage'
import { AppFrame } from './layouts/AppFrame'
import { TabLayout } from './layouts/TabLayout'
import { RouteErrorPage } from './RouteErrorPage'
import { routePaths } from './routePaths'

/** Route map from the Page Flow PRD, section 3. */
export const appRoutes: RouteObject[] = [
  {
    element: <AppFrame />,
    errorElement: <RouteErrorPage />,
    children: [
      { index: true, path: '/', element: <Navigate to={routePaths.home} replace /> },
      // Public (signed-out only)
      {
        element: <PublicOnlyRoute />,
        children: [
          { path: routePaths.welcome, element: <WelcomePage /> },
          { path: routePaths.signup, element: <SignupPage /> },
        ],
      },
      // Signed in
      {
        element: <RequireSession />,
        children: [
          {
            element: <TabLayout />,
            children: [
              { path: routePaths.home, element: <HomePage /> },
              { path: routePaths.wardrobe, element: <WardrobePage /> },
              { path: routePaths.saved, element: <SavedPage /> },
              { path: routePaths.profile, element: <ProfilePage /> },
            ],
          },
          { path: routePaths.avatarConsent, element: <AvatarConsentPage /> },
          { path: routePaths.avatarCreate, element: <AvatarCreatePage /> },
          { path: routePaths.avatarBasic, element: <AvatarBasicPage /> },
          { path: '/try/:previewId', element: <TryResultPage /> },
          { path: routePaths.wardrobeAdd, element: <WardrobeAddPage /> },
          { path: '/wardrobe/item/:itemId', element: <WardrobeItemPage /> },
          { path: '/saved/:lookId', element: <SavedLookPage /> },
          { path: routePaths.profilePremium, element: <PremiumPage /> },
          { path: routePaths.profileDemo, element: <DemoPersonaPage /> },
          { path: routePaths.designKit, element: <DesignKitPage /> },
        ],
      },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]
