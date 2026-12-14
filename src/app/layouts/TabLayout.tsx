import { Outlet } from 'react-router'
import { BottomNav } from '../BottomNav'

/** Top-level pages (Home, Wardrobe, Saved, Profile) share the bottom bar. */
export function TabLayout() {
  return (
    <>
      <div className="pb-28">
        <Outlet />
      </div>
      <BottomNav />
    </>
  )
}
