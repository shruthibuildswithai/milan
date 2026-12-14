import { NavLink } from 'react-router'
import { classNames } from '../lib/classNames'
import { navigationItems } from './navigation'

export function BottomNav() {
  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-20 mx-auto max-w-[430px] border-t border-ivory-300 bg-ivory-50/95 pb-[env(safe-area-inset-bottom)] backdrop-blur"
    >
      <ul className="flex items-stretch justify-around px-2">
        {navigationItems.map(({ path, label, icon: Icon }) => (
          <li key={path} className="flex-1">
            <NavLink
              to={path}
              className={({ isActive }) =>
                classNames(
                  'flex min-h-16 flex-col items-center justify-center gap-1 text-xs font-medium',
                  isActive ? 'text-plum-700' : 'text-ink-500',
                )
              }
            >
              {({ isActive }) => (
                <>
                  <Icon aria-hidden="true" className={classNames('size-6', isActive && 'stroke-[2.5]')} />
                  <span>{label}</span>
                </>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}
