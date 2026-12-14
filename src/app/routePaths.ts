/** Every route from the Page Flow PRD, in one place so links never drift. */
export const routePaths = {
  welcome: '/welcome',
  signup: '/signup',
  avatarConsent: '/avatar/consent',
  avatarCreate: '/avatar/create',
  avatarBasic: '/avatar/basic',
  home: '/home',
  tryResult: (previewId: string) => `/try/${encodeURIComponent(previewId)}`,
  wardrobe: '/wardrobe',
  wardrobeAdd: '/wardrobe/add',
  wardrobeItem: (itemId: string) => `/wardrobe/item/${encodeURIComponent(itemId)}`,
  saved: '/saved',
  savedLook: (lookId: string) => `/saved/${encodeURIComponent(lookId)}`,
  profile: '/profile',
  profilePremium: '/profile/premium',
  profileDemo: '/profile/demo',
  designKit: '/design-kit',
} as const
