import { useNavigate } from 'react-router'
import { Compass } from 'lucide-react'
import { EmptyState } from '../../../design-system/components'

export function NotFoundPage() {
  const navigate = useNavigate()
  return (
    <EmptyState
      icon={<Compass className="size-7" />}
      title="We couldn't find that page"
      description="It may have moved. Head back home to keep going."
      actionLabel="Go home"
      onAction={() => void navigate('/')}
    />
  )
}
