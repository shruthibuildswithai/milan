import { useId, type InputHTMLAttributes, type ReactNode } from 'react'
import { classNames } from '../../lib/classNames'

export interface TextFieldProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'id' | 'aria-invalid' | 'aria-describedby' | 'prefix'> {
  readonly label: string
  readonly errorMessage?: string | null
  readonly hint?: string
  /** Shown inside the field before the input, e.g. "+91". */
  readonly inputPrefix?: ReactNode
}

/** Labelled input with hint and inline error, announced to screen readers. */
export function TextField({ label, errorMessage = null, hint, inputPrefix, className, ...inputProps }: TextFieldProps) {
  const inputId = useId()
  const hintId = useId()
  const errorId = useId()
  const hasError = errorMessage !== null && errorMessage !== ''
  const describedBy = [hint !== undefined ? hintId : null, hasError ? errorId : null].filter(Boolean).join(' ')

  return (
    <div className={className}>
      <label htmlFor={inputId} className="block text-sm font-semibold text-ink-900">
        {label}
      </label>
      {hint !== undefined && (
        <p id={hintId} className="mt-0.5 text-xs text-ink-500">
          {hint}
        </p>
      )}
      <div
        className={classNames(
          'mt-1.5 flex items-center gap-2 rounded-xl bg-ivory-50 px-3 ring-1 focus-within:ring-2',
          hasError ? 'ring-danger-700 focus-within:ring-danger-700' : 'ring-ivory-300 focus-within:ring-plum-500',
        )}
      >
        {inputPrefix !== undefined && <span className="text-base text-ink-700">{inputPrefix}</span>}
        <input
          id={inputId}
          aria-invalid={hasError}
          aria-describedby={describedBy === '' ? undefined : describedBy}
          className="min-h-12 min-w-0 flex-1 bg-transparent text-base text-ink-900 placeholder:text-ink-500 focus:outline-none"
          {...inputProps}
        />
      </div>
      {hasError && (
        <p id={errorId} className="mt-1.5 text-sm text-danger-700">
          {errorMessage}
        </p>
      )}
    </div>
  )
}
