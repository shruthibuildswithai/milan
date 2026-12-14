import type { HTMLAttributes } from 'react'
import { classNames } from '../../lib/classNames'

export interface CardProps extends HTMLAttributes<HTMLElement> {
  readonly as?: 'article' | 'section' | 'div'
}

export function Card({ as: Element = 'article', className, children, ...rest }: CardProps) {
  return (
    <Element
      className={classNames('rounded-[var(--radius-card)] bg-ivory-50 p-4 shadow-[var(--shadow-card)]', className)}
      {...rest}
    >
      {children}
    </Element>
  )
}
