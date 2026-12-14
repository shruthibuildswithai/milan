import { Link } from 'react-router'
import { Hammer } from 'lucide-react'
import { AppHeader, Card } from '../../design-system/components'

export interface PlaceholderLink {
  readonly label: string
  readonly to: string
}

export interface PlaceholderPageProps {
  readonly title: string
  readonly purpose: string
  /** What the finished page will contain, from the Page Flow PRD. */
  readonly plannedContents: ReadonlyArray<string>
  readonly backFallbackPath?: string
  readonly links?: ReadonlyArray<PlaceholderLink>
}

/** Stand-in for a PRD page that is built later, so the whole route map can be walked in Page 0. */
export function PlaceholderPage({ title, purpose, plannedContents, backFallbackPath, links = [] }: PlaceholderPageProps) {
  return (
    <>
      <AppHeader title={title} {...(backFallbackPath !== undefined ? { backFallbackPath } : {})} />
      <div className="space-y-4 px-5 pb-8">
        <Card as="section" aria-labelledby="placeholder-heading" className="border border-dashed border-plum-100 shadow-none">
          <div className="flex items-center gap-2 text-plum-700">
            <Hammer aria-hidden="true" className="size-5" />
            <h2 id="placeholder-heading" className="text-sm font-semibold">Built in a later page</h2>
          </div>
          <p className="mt-2 text-sm text-ink-700">{purpose}</p>
          <ul className="mt-3 list-disc space-y-1 pl-5 text-sm text-ink-500">
            {plannedContents.map((content) => (
              <li key={content}>{content}</li>
            ))}
          </ul>
        </Card>
        {links.length > 0 && (
          <nav aria-label="Prototype links" className="flex flex-col gap-2">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                className="flex min-h-11 items-center justify-center rounded-full bg-ivory-50 px-4 text-sm font-semibold text-plum-700 ring-1 ring-inset ring-plum-700"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        )}
      </div>
    </>
  )
}
