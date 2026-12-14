import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { classNames } from '../../lib/classNames'

export interface IconButtonProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'aria-label'> {
  /** Required: icon-only buttons need a spoken name. */
  readonly label: string
  readonly icon: ReactNode
  readonly tone?: 'plain' | 'filled'
}

export function IconButton({ label, icon, tone = 'plain', className, type = 'button', ...rest }: IconButtonProps) {
  return (
    <button
      type={type}
      aria-label={label}
      className={classNames(
        'inline-flex size-11 shrink-0 items-center justify-center rounded-full transition-colors',
        tone === 'filled' ? 'bg-plum-700 text-ivory-50 hover:bg-plum-900' : 'text-ink-900 hover:bg-ivory-200',
        className,
      )}
      {...rest}
    >
      <span aria-hidden="true" className="inline-flex">{icon}</span>
    </button>
  )
}
