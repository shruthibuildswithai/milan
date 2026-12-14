import { Link, useNavigate } from 'react-router'
import { Plus, Shirt } from 'lucide-react'
import { routePaths } from '../../../app/routePaths'
import { AppHeader, EmptyState, IconButton } from '../../../design-system/components'

export function WardrobePage() {
  const navigate = useNavigate()
  const goToAdd = () => void navigate(routePaths.wardrobeAdd)
  return (
    <>
      <AppHeader
        title="My wardrobe"
        subtitle="0 pieces"
        action={<IconButton label="Add clothes" tone="filled" icon={<Plus className="size-6" />} onClick={goToAdd} />}
      />
      <EmptyState
        icon={<Shirt className="size-7" />}
        title="Your wardrobe is waiting"
        description="Add your first pieces. Search, category chips and the grid are built in the Wardrobe page."
        actionLabel="Add your wardrobe"
        onAction={goToAdd}
      />
      <p className="text-center text-sm">
        <Link to={routePaths.wardrobeItem('sample-item')} className="font-semibold text-plum-700 underline underline-offset-4">
          Preview: open a sample item
        </Link>
      </p>
    </>
  )
}
