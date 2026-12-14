import type { ReactNode } from 'react'
import { ArrowLeft } from 'lucide-react'
import { useLocation, useNavigate } from 'react-router'
import { IconButton } from './IconButton'

export interface AppHeaderProps {
  /** Shown as the page's h1. */
  readonly title: ReactNode
  /** Accessible name when the title is a logo or other non-text element. */
  readonly accessibleTitle?: string
  readonly subtitle?: string
  /** Pages below the top level get a back arrow. Where to go if there is no history (e.g. opened from a link). */
  readonly backFallbackPath?: string
  readonly action?: ReactNode
}

/** Page header from the PRD: optional back arrow on the left, title, optional action (such as "+") on the right. */
export function AppHeader({ title, accessibleTitle, subtitle, backFallbackPath, action }: AppHeaderProps) {
  const navigate = useNavigate()
  const location = useLocation()

  const goBack = () => {
    const hasInAppHistory = location.key !== 'default'
    if (hasInAppHistory) void navigate(-1)
    else if (backFallbackPath !== undefined) void navigate(backFallbackPath, { replace: true })
  }

  return (
    <header className="flex min-h-16 items-center gap-2 px-3 pt-3 pb-2">
      {backFallbackPath !== undefined && <IconButton label="Back" icon={<ArrowLeft className="size-6" />} onClick={goBack} />}
      <div className={backFallbackPath === undefined ? 'min-w-0 flex-1 pl-2' : 'min-w-0 flex-1'}>
        <h1 className="truncate font-display text-2xl font-semibold tracking-tight text-ink-900" aria-label={accessibleTitle}>
          {title}
        </h1>
        {subtitle !== undefined && <p className="truncate text-sm text-ink-500">{subtitle}</p>}
      </div>
      {action}
    </header>
  )
}
