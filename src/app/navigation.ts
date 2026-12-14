import type { LucideIcon } from 'lucide-react'
import { CircleUserRound, Heart, House, Shirt } from 'lucide-react'
import { routePaths } from './routePaths'

export interface NavigationItem {
  readonly path: string
  readonly label: string
  readonly icon: LucideIcon
}

/** Bottom bar tabs, in display order (PRD section 3). */
export const navigationItems: ReadonlyArray<NavigationItem> = [
  { path: routePaths.home, label: 'Home', icon: House },
  { path: routePaths.wardrobe, label: 'Wardrobe', icon: Shirt },
  { path: routePaths.saved, label: 'Saved', icon: Heart },
  { path: routePaths.profile, label: 'Profile', icon: CircleUserRound },
]
