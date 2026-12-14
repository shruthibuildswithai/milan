import { CircleAlert } from 'lucide-react'

export interface InlineAlertProps {
  readonly message: string
}

/** Form-level error (for example, wrong password or offline). Announced immediately. */
export function InlineAlert({ message }: InlineAlertProps) {
  return (
    <div role="alert" className="flex items-start gap-2 rounded-xl bg-danger-50 px-3 py-2.5 text-sm text-danger-700">
      <CircleAlert aria-hidden="true" className="mt-0.5 size-4 shrink-0" />
      <span>{message}</span>
    </div>
  )
}
