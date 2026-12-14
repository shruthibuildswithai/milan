import { useNavigate } from 'react-router'
import { Compass } from 'lucide-react'
import { routePaths } from '../../../app/routePaths'
import { AppHeader, EmptyState } from '../../../design-system/components'

export function NotFoundPage() {
  const navigate = useNavigate()
  return (
    <>
      <AppHeader title="Page not found" />
      <EmptyState
        icon={<Compass className="size-7" />}
        title="We couldn't find that page"
        description="It may have moved. Head back home to keep going."
        actionLabel="Go home"
        onAction={() => void navigate(routePaths.home)}
      />
    </>
  )
}
