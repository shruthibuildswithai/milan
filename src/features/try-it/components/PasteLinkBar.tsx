import { useId, useState, type FormEvent } from 'react'
import { ArrowRight, Link2 } from 'lucide-react'
import { logger } from '../../../lib/logger'
import { validateProductLink } from '../productLinkValidation'

export interface PasteLinkBarProps {
  readonly onValidLink: (productUrl: URL) => void
}

/** Fixed at the top of Home (PRD section 3). Entry point for "Try it with my wardrobe". */
export function PasteLinkBar({ onValidLink }: PasteLinkBarProps) {
  const inputId = useId()
  const errorId = useId()
  const [linkInput, setLinkInput] = useState('')
  const [errorMessage, setErrorMessage] = useState<string | null>(null)

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const validation = validateProductLink(linkInput)
    if (!validation.isValid) {
      logger.warn('try_it.paste_link.invalid', { inputLength: linkInput.length })
      setErrorMessage(validation.message)
      return
    }
    logger.info('try_it.paste_link.submitted', { host: validation.url.hostname })
    setErrorMessage(null)
    onValidLink(validation.url)
  }

  return (
    <form onSubmit={handleSubmit} noValidate className="sticky top-0 z-10 bg-ivory-100/95 px-4 pb-3 pt-1 backdrop-blur">
      <label htmlFor={inputId} className="sr-only">Product link</label>
      <div className="flex items-center gap-2 rounded-full bg-ivory-50 py-1 pl-4 pr-1 shadow-[var(--shadow-card)] ring-1 ring-ivory-300 focus-within:ring-2 focus-within:ring-plum-500">
        <Link2 aria-hidden="true" className="size-5 shrink-0 text-ink-500" />
        <input
          id={inputId}
          type="url"
          inputMode="url"
          autoComplete="off"
          value={linkInput}
          onChange={(event) => {
            setLinkInput(event.target.value)
            if (errorMessage !== null) setErrorMessage(null)
          }}
          placeholder="Paste a Myntra, Ajio or any product link"
          aria-invalid={errorMessage !== null}
          aria-describedby={errorMessage !== null ? errorId : undefined}
          className="min-h-11 min-w-0 flex-1 bg-transparent text-base text-ink-900 placeholder:text-ink-500 focus:outline-none"
        />
        <button
          type="submit"
          aria-label="Try this link"
          className="inline-flex size-10 shrink-0 items-center justify-center rounded-full bg-plum-700 text-ivory-50 hover:bg-plum-900"
        >
          <ArrowRight aria-hidden="true" className="size-5" />
        </button>
      </div>
      {errorMessage !== null && (
        <p id={errorId} role="alert" className="mt-2 px-4 text-sm text-danger-700">
          {errorMessage}
        </p>
      )}
    </form>
  )
}
