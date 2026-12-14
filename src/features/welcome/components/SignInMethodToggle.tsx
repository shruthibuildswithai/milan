import { classNames } from '../../../lib/classNames'

export type FormSignInMethod = 'email' | 'phone'

const methodOptions: ReadonlyArray<{ readonly value: FormSignInMethod; readonly label: string }> = [
  { value: 'email', label: 'Email' },
  { value: 'phone', label: 'Phone' },
]

export interface SignInMethodToggleProps {
  readonly selectedMethod: FormSignInMethod
  readonly onSelect: (method: FormSignInMethod) => void
  readonly isDisabled: boolean
}

/** Two-option switch between the email form and the phone OTP form. */
export function SignInMethodToggle({ selectedMethod, onSelect, isDisabled }: SignInMethodToggleProps) {
  return (
    <div role="group" aria-label="Sign in with" className="grid grid-cols-2 gap-1 rounded-full bg-ivory-200 p-1">
      {methodOptions.map(({ value, label }) => {
        const isSelected = value === selectedMethod
        return (
          <button
            key={value}
            type="button"
            aria-pressed={isSelected}
            disabled={isDisabled}
            onClick={() => onSelect(value)}
            className={classNames(
              'min-h-10 rounded-full text-sm font-semibold transition-colors',
              isSelected ? 'bg-ivory-50 text-plum-700 shadow-[var(--shadow-card)]' : 'text-ink-700',
            )}
          >
            {label}
          </button>
        )
      })}
    </div>
  )
}
