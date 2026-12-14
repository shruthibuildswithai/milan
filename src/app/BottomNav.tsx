import { NavLink } from 'react-router'
import { classNames } from '../lib/classNames'
import { navigationItems } from './navigation'

export function BottomNav() {
  return (
    <nav
      aria-label="Main"
      className="fixed inset-x-0 bottom-0 z-20 border-t border-ivory-300 bg-ivory-50/95 pb-[env(safe-area-inset-bottom)] backdrop-blur"
    >
      <ul className="mx-auto flex max-w-md items-end justify-around px-2">
        {navigationItems.map(({ path, label, icon: Icon, isPrimaryAction }) => (
          <li key={path} className="flex-1">
            <NavLink
              to={path}
              end={path === '/'}
              className={({ isActive }) =>
                classNames(
                  'flex min-h-14 flex-col items-center justify-center gap-0.5 text-xs font-medium',
                  isActive ? 'text-plum-700' : 'text-ink-500',
                )
              }
            >
              {({ isActive }) => (
                <>
                  {isPrimaryAction ? (
                    <span
                      aria-hidden="true"
                      className={classNames(
                        '-mt-5 flex size-12 items-center justify-center rounded-full shadow-[var(--shadow-card)]',
                        isActive ? 'bg-plum-900 text-ivory-50' : 'bg-plum-700 text-ivory-50',
                      )}
                    >
                      <Icon className="size-6" />
                    </span>
                  ) : (
                    <Icon aria-hidden="true" className={classNames('size-6', isActive && 'stroke-[2.5]')} />
                  )}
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
