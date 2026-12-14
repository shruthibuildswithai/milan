import { Link } from 'react-router'
import { ChevronRight, Palette } from 'lucide-react'
import { Card, PageHeader } from '../../../design-system/components'

export function ProfilePage() {
  return (
    <>
      <PageHeader title="Profile" subtitle="Your settings arrive in page 12." />
      <div className="px-5">
        <Card as="section" aria-labelledby="preview-tools-heading">
          <h2 id="preview-tools-heading" className="font-display text-lg font-semibold">Preview tools</h2>
          <Link
            to="/design-kit"
            className="mt-3 flex min-h-11 items-center justify-between rounded-xl px-1 text-sm font-semibold text-plum-700"
          >
            <span className="inline-flex items-center gap-2">
              <Palette aria-hidden="true" className="size-5" />
              Design kit
            </span>
            <ChevronRight aria-hidden="true" className="size-5" />
          </Link>
        </Card>
      </div>
    </>
  )
}
