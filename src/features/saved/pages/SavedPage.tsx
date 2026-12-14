import { Link, useNavigate } from 'react-router'
import { Heart } from 'lucide-react'
import { routePaths } from '../../../app/routePaths'
import { AppHeader, EmptyState } from '../../../design-system/components'
import { PlaceholderPage } from '../../prototype/PlaceholderPage'

export function SavedPage() {
  const navigate = useNavigate()
  return (
    <>
      <AppHeader title="Saved" subtitle="Looks · Tried items" />
      <EmptyState
        icon={<Heart className="size-7" />}
        title="No looks saved yet"
        description="Style your first outfit. The Looks and Tried items tabs are built in the Saved page."
        actionLabel="Go to Home"
        onAction={() => void navigate(routePaths.home)}
      />
      <p className="text-center text-sm">
        <Link to={routePaths.savedLook('sample-look')} className="font-semibold text-plum-700 underline underline-offset-4">
          Preview: open a sample look
        </Link>
      </p>
    </>
  )
}

export function SavedLookPage() {
  return (
    <PlaceholderPage
      title="Look"
      backFallbackPath={routePaths.saved}
      purpose="See a saved look in full."
      plannedContents={['Full avatar view', 'Wear it today', 'Delete (asks first)']}
    />
  )
}
