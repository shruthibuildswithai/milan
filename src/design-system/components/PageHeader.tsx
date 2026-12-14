import type { ReactNode } from 'react'

export interface PageHeaderProps {
  readonly title: string
  readonly subtitle?: string
  readonly action?: ReactNode
}

/** Consistent page title. Each page has exactly one h1. */
export function PageHeader({ title, subtitle, action }: PageHeaderProps) {
  return (
    <header className="flex items-start justify-between gap-4 px-5 pb-4 pt-6">
      <div>
        <h1 className="font-display text-3xl font-semibold tracking-tight text-ink-900">{title}</h1>
        {subtitle !== undefined && <p className="mt-1 text-sm text-ink-500">{subtitle}</p>}
      </div>
      {action}
    </header>
  )
}
