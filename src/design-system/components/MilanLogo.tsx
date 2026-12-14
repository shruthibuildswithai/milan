import { classNames } from '../../lib/classNames'

export interface MilanLogoProps {
  readonly size?: 'md' | 'xl'
}

/** The मिlan wordmark: Devanagari "मि" joined to "lan". Read aloud as "Milan". */
export function MilanLogo({ size = 'md' }: MilanLogoProps) {
  return (
    <span
      role="img"
      aria-label="Milan"
      className={classNames('inline-flex items-baseline font-semibold text-plum-700', size === 'xl' ? 'text-6xl' : 'text-3xl')}
    >
      <span aria-hidden="true" className="font-[family-name:var(--font-devanagari)] leading-none">मि</span>
      <span aria-hidden="true" className="font-display leading-none tracking-tight">lan</span>
    </span>
  )
}
