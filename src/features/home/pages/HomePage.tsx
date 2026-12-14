import { Link } from 'react-router'
import { Sparkles } from 'lucide-react'
import { Card, PageHeader } from '../../../design-system/components'

export function HomePage() {
  return (
    <>
      <PageHeader title="Milan" subtitle="Know before you buy." />
      <div className="space-y-4 px-5">
        <Card className="bg-plum-700 text-ivory-50">
          <p className="text-sm font-medium text-plum-100">Found something you like?</p>
          <h2 className="mt-1 font-display text-2xl font-semibold">Try it with your wardrobe before you buy it.</h2>
          <Link
            to="/try"
            className="mt-4 inline-flex min-h-11 items-center gap-2 rounded-full bg-marigold-400 px-5 text-sm font-semibold text-ink-900"
          >
            <Sparkles aria-hidden="true" className="size-4" />
            Try a new item
          </Link>
        </Card>
        <Card>
          <h2 className="font-display text-lg font-semibold">Today's outfits</h2>
          <p className="mt-1 text-sm text-ink-500">Daily mix-and-match from your own clothes arrives in page 10.</p>
        </Card>
      </div>
    </>
  )
}
