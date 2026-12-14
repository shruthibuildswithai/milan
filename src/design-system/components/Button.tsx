import type { ButtonHTMLAttributes, ReactNode } from 'react'
import { LoaderCircle } from 'lucide-react'
import { classNames } from '../../lib/classNames'

export type ButtonVariant = 'primary' | 'secondary' | 'ghost' | 'buy' | 'skip'
export type ButtonSize = 'md' | 'lg'

export interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  readonly variant?: ButtonVariant
  readonly size?: ButtonSize
  readonly isLoading?: boolean
  readonly loadingLabel?: string
  readonly leadingIcon?: ReactNode
  readonly isFullWidth?: boolean
}

const variantClasses: Record<ButtonVariant, string> = {
  primary: 'bg-plum-700 text-ivory-50 hover:bg-plum-900 active:bg-plum-900',
  secondary: 'bg-ivory-50 text-plum-700 ring-1 ring-inset ring-plum-700 hover:bg-plum-50',
  ghost: 'bg-transparent text-plum-700 hover:bg-plum-50',
  buy: 'bg-buy-700 text-white hover:brightness-110',
  skip: 'bg-skip-700 text-white hover:brightness-110',
}

const sizeClasses: Record<ButtonSize, string> = {
  md: 'min-h-11 px-4 text-sm',
  lg: 'min-h-13 px-6 text-base',
}

export function Button({
  variant = 'primary',
  size = 'md',
  isLoading = false,
  loadingLabel = 'Loading',
  leadingIcon,
  isFullWidth = false,
  disabled,
  className,
  children,
  type = 'button',
  ...rest
}: ButtonProps) {
  const isDisabled = disabled === true || isLoading
  return (
    <button
      type={type}
      disabled={isDisabled}
      aria-busy={isLoading || undefined}
      className={classNames(
        'inline-flex items-center justify-center gap-2 rounded-full font-semibold transition-colors',
        'disabled:cursor-not-allowed disabled:opacity-60',
        variantClasses[variant],
        sizeClasses[size],
        isFullWidth && 'w-full',
        className,
      )}
      {...rest}
    >
      {isLoading ? (
        <>
          <LoaderCircle aria-hidden="true" className="size-4 animate-spin motion-reduce:animate-none" />
          <span>{loadingLabel}</span>
        </>
      ) : (
        <>
          {leadingIcon !== undefined && <span aria-hidden="true" className="inline-flex">{leadingIcon}</span>}
          {children}
        </>
      )}
    </button>
  )
}
