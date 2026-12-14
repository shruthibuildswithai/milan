import type { SignedInUser } from '../features/auth/types'

export const demoTestUser: SignedInUser = {
  id: 'test-user',
  displayName: 'Ananya',
  signInMethod: 'email',
  isNewAccount: false,
}
