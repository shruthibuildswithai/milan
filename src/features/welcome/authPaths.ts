import { routePaths } from '../../app/routePaths'
import type { AuthMode } from '../auth/types'

export function authPathFor(mode: AuthMode): string {
  return mode === 'login' ? `${routePaths.signup}?mode=login` : routePaths.signup
}
