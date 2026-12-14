import type { ReactNode } from 'react'
import { CircleAlert } from 'lucide-react'
import { Button } from './Button'

interface StateMessageProps {
  readonly icon: ReactNode
  readonly title: string
  readonly description: string
  readonly actionLabel?: string
  readonly onAction?: () => void
  readonly role?: 'status' | 'alert'
}

function StateMessage({ icon, title, description, actionLabel, onAction, role = 'status' }: StateMessageProps) {
  return (
    <div role={role} className="flex flex-col items-center gap-3 px-6 py-10 text-center">
      <div aria-hidden="true" className="flex size-14 items-center justify-center rounded-full bg-plum-50 text-plum-700">
        {icon}
      </div>
      <h2 className="font-display text-xl font-semibold text-ink-900">{title}</h2>
      <p className="max-w-xs text-sm text-ink-500">{description}</p>
      {actionLabel !== undefined && onAction !== undefined && (
        <Button variant="secondary" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  )
}

export interface EmptyStateProps {
  readonly icon: ReactNode
  readonly title: string
  readonly description: string
  readonly actionLabel?: string
  readonly onAction?: () => void
}

/** Friendly message for when there is nothing to show yet. */
export function EmptyState(props: EmptyStateProps) {
  return <StateMessage {...props} role="status" />
}

export interface ErrorStateProps {
  readonly title?: string
  readonly description: string
  readonly retryLabel?: string
  readonly onRetry?: () => void
}

/** Clear, user-friendly error with an optional retry. Announced to screen readers. */
export function ErrorState({ title = 'Something went wrong', description, retryLabel = 'Try again', onRetry }: ErrorStateProps) {
  return (
    <StateMessage
      icon={<CircleAlert className="size-7" />}
      title={title}
      description={description}
      {...(onRetry !== undefined ? { actionLabel: retryLabel, onAction: onRetry } : {})}
      role="alert"
    />
  )
}
