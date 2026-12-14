import { Check, UserRound } from 'lucide-react'

const photoTips: ReadonlyArray<string> = ['Stand straight, facing the camera', 'Wear fitted clothes', 'Find good light', 'Use a plain background']

/** Example silhouette and the photo tips from the PRD. */
export function PhotoTips() {
  return (
    <div className="flex items-center gap-4 rounded-[var(--radius-card)] bg-ivory-50 p-4 shadow-[var(--shadow-card)]">
      <div aria-hidden="true" className="flex h-36 w-20 shrink-0 items-center justify-center rounded-2xl border-2 border-dashed border-plum-100 bg-plum-50">
        <UserRound className="size-14 text-plum-500" strokeWidth={1.25} />
      </div>
      <div>
        <h2 className="text-sm font-semibold text-ink-900">For the best avatar</h2>
        <ul className="mt-2 space-y-1.5">
          {photoTips.map((tip) => (
            <li key={tip} className="flex items-start gap-2 text-sm text-ink-700">
              <Check aria-hidden="true" className="mt-0.5 size-4 shrink-0 text-success-700" />
              {tip}
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
