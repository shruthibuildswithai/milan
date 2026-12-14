import type { LucideIcon } from 'lucide-react'
import { House, Shirt, Sparkles, Heart, CircleUserRound } from 'lucide-react'

export interface NavigationItem {
  readonly path: string
  readonly label: string
  readonly icon: LucideIcon
  readonly isPrimaryAction: boolean
}

/** Bottom navigation, in display order. "Try" is the North Star and gets the prominent centre slot. */
export const navigationItems: ReadonlyArray<NavigationItem> = [
  { path: '/', label: 'Home', icon: House, isPrimaryAction: false },
  { path: '/wardrobe', label: 'Wardrobe', icon: Shirt, isPrimaryAction: false },
  { path: '/try', label: 'Try', icon: Sparkles, isPrimaryAction: true },
  { path: '/saved', label: 'Saved', icon: Heart, isPrimaryAction: false },
  { path: '/profile', label: 'Profile', icon: CircleUserRound, isPrimaryAction: false },
]
