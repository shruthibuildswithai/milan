import { classNames } from '../../lib/classNames'

export interface SkeletonProps {
  readonly className?: string
}

/** Decorative shimmer block. Wrap groups of skeletons in an element with role="status" and a label. */
export function Skeleton({ className }: SkeletonProps) {
  return <div aria-hidden="true" className={classNames('milan-skeleton rounded-xl', className)} />
}

export interface SkeletonOutfitCardProps {
  readonly label?: string
}

/** Placeholder shown instantly while an outfit is being prepared. */
export function SkeletonOutfitCard({ label = 'Preparing outfit' }: SkeletonOutfitCardProps) {
  return (
    <div role="status" aria-label={label} className="rounded-[var(--radius-card)] bg-ivory-50 p-3 shadow-[var(--shadow-card)]">
      <Skeleton className="aspect-[3/4] w-full" />
      <div className="mt-3 flex gap-2">
        <Skeleton className="size-10" />
        <Skeleton className="size-10" />
        <Skeleton className="size-10" />
      </div>
      <Skeleton className="mt-3 h-3 w-2/3" />
    </div>
  )
}
