import { Check, X } from 'lucide-react'
import { classNames } from '../../lib/classNames'

export type VerdictDecision = 'buy' | 'skip'

export interface VerdictBadgeProps {
  readonly decision: VerdictDecision
  readonly score: number
  readonly outfitsUnlocked: number
  readonly reason: string
}

const decisionStyles: Record<VerdictDecision, { readonly label: string; readonly container: string; readonly pill: string }> = {
  buy: { label: 'Buy it', container: 'bg-buy-50', pill: 'bg-buy-700' },
  skip: { label: 'Skip it', container: 'bg-skip-50', pill: 'bg-skip-700' },
}

function clampScore(score: number): number {
  return Math.min(100, Math.max(0, Math.round(score)))
}

/** The honest Buy or Skip verdict: plain words, outfits-unlocked count and a 0 to 100 score. */
export function VerdictBadge({ decision, score, outfitsUnlocked, reason }: VerdictBadgeProps) {
  const style = decisionStyles[decision]
  const safeScore = clampScore(score)
  const outfitsLabel = outfitsUnlocked === 1 ? 'Unlocks 1 new outfit' : `Unlocks ${outfitsUnlocked} new outfits`
  return (
    <section aria-label={`Verdict: ${style.label}`} className={classNames('rounded-[var(--radius-card)] p-4', style.container)}>
      <div className="flex items-center justify-between gap-3">
        <span className={classNames('inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-bold text-white', style.pill)}>
          {decision === 'buy' ? <Check aria-hidden="true" className="size-4" /> : <X aria-hidden="true" className="size-4" />}
          {style.label}
        </span>
        <span className="text-sm font-semibold text-ink-900">
          Wardrobe fit <span className="font-display text-lg">{safeScore}</span>/100
        </span>
      </div>
      <p className="mt-3 text-base font-medium text-ink-900">{reason}</p>
      <p className="mt-1 text-sm text-ink-700">{outfitsLabel}</p>
      <div
        role="meter"
        aria-label="Wardrobe fit score"
        aria-valuemin={0}
        aria-valuemax={100}
        aria-valuenow={safeScore}
        className="mt-3 h-2 w-full overflow-hidden rounded-full bg-white/70"
      >
        <div className={classNames('h-full rounded-full', style.pill)} style={{ width: `${safeScore}%` }} />
      </div>
    </section>
  )
}
