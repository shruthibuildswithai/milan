import { Link, useNavigate } from 'react-router'
import { ChevronRight, Crown, LogOut, Palette, UsersRound } from 'lucide-react'
import type { LucideIcon } from 'lucide-react'
import { routePaths } from '../../../app/routePaths'
import { AppHeader, Button, Card } from '../../../design-system/components'
import { useSession } from '../../auth/useSession'

interface ProfileLink {
  readonly label: string
  readonly to: string
  readonly icon: LucideIcon
}

const profileLinks: ReadonlyArray<ProfileLink> = [
  { label: 'Upgrade to Premium', to: routePaths.profilePremium, icon: Crown },
  { label: 'Demo: switch persona', to: routePaths.profileDemo, icon: UsersRound },
  { label: 'Design kit', to: routePaths.designKit, icon: Palette },
]

export function ProfilePage() {
  const navigate = useNavigate()
  const { signOut, user } = useSession()

  const logOut = () => {
    signOut()
    void navigate(routePaths.welcome, { replace: true })
  }

  return (
    <>
      <AppHeader title="Profile" {...(user !== null ? { subtitle: `Signed in as ${user.displayName}` } : {})} />
      <div className="space-y-4 px-5">
        <Card as="section" aria-label="Profile links" className="p-2">
          <ul>
            {profileLinks.map(({ label, to, icon: Icon }) => (
              <li key={to}>
                <Link
                  to={to}
                  className="flex min-h-12 items-center justify-between rounded-xl px-3 text-sm font-semibold text-ink-900 hover:bg-ivory-200"
                >
                  <span className="inline-flex items-center gap-3">
                    <Icon aria-hidden="true" className="size-5 text-plum-700" />
                    {label}
                  </span>
                  <ChevronRight aria-hidden="true" className="size-5 text-ink-500" />
                </Link>
              </li>
            ))}
          </ul>
        </Card>
        <Button variant="secondary" isFullWidth leadingIcon={<LogOut className="size-4" />} onClick={logOut}>
          Log out
        </Button>
      </div>
    </>
  )
}
