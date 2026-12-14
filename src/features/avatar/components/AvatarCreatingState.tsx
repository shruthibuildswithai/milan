import { useEffect, useState } from 'react'
import { UserRound } from 'lucide-react'

const progressMessages: ReadonlyArray<string> = ['Checking your photo…', 'Creating your avatar…', 'Dressing you in starter basics…']
const MESSAGE_INTERVAL_MS = 1100

export interface AvatarCreatingStateProps {
  readonly firstMessage?: string
}

/** Shimmer over a silhouette with named progress, because avatar creation takes several seconds. */
export function AvatarCreatingState({ firstMessage }: AvatarCreatingStateProps) {
  const messages = firstMessage !== undefined ? [firstMessage, ...progressMessages.slice(1)] : progressMessages
  const [messageIndex, setMessageIndex] = useState(0)

  useEffect(() => {
    const intervalId = window.setInterval(() => {
      setMessageIndex((index) => Math.min(index + 1, messages.length - 1))
    }, MESSAGE_INTERVAL_MS)
    return () => window.clearInterval(intervalId)
  }, [messages.length])

  return (
    <div role="status" aria-live="polite" className="flex flex-col items-center gap-5 py-6">
      <div className="milan-skeleton relative flex h-[52dvh] max-h-[460px] w-full items-center justify-center overflow-hidden rounded-[var(--radius-card)]">
        <UserRound aria-hidden="true" className="size-40 text-ivory-50" strokeWidth={0.75} />
      </div>
      <p className="font-display text-xl font-semibold text-ink-900">{messages[messageIndex]}</p>
      <p className="text-sm text-ink-500">This takes about 10 to 20 seconds.</p>
    </div>
  )
}
