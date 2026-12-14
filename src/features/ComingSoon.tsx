import type { ReactNode } from 'react'
import { EmptyState, PageHeader } from '../design-system/components'

export interface ComingSoonPageProps {
  readonly title: string
  readonly subtitle: string
  readonly icon: ReactNode
  readonly plannedPageNumber: number
  readonly description: string
}

/** Placeholder used by Page 0 for screens that are built in later pages of the plan. */
export function ComingSoonPage({ title, subtitle, icon, plannedPageNumber, description }: ComingSoonPageProps) {
  return (
    <>
      <PageHeader title={title} subtitle={subtitle} />
      <EmptyState icon={icon} title={`Coming in page ${plannedPageNumber}`} description={description} />
    </>
  )
}
