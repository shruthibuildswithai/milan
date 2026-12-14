import { classNames } from '../../lib/classNames'

export type TagTone = 'neutral' | 'plum' | 'marigold'

export interface TagProps {
  readonly label: string
  readonly tone?: TagTone
}

const toneClasses: Record<TagTone, string> = {
  neutral: 'bg-ivory-200 text-ink-700',
  plum: 'bg-plum-100 text-plum-900',
  marigold: 'bg-marigold-100 text-ink-900',
}

/** Small read-only label, used for item tags such as category, colour and style. */
export function Tag({ label, tone = 'neutral' }: TagProps) {
  return (
    <span className={classNames('inline-flex items-center rounded-full px-3 py-1 text-xs font-medium', toneClasses[tone])}>
      {label}
    </span>
  )
}
