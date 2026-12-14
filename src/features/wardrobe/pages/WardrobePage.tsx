import { Shirt } from 'lucide-react'
import { ComingSoonPage } from '../../ComingSoon'

export function WardrobePage() {
  return (
    <ComingSoonPage
      title="Wardrobe"
      subtitle="Everything you own, in one place."
      icon={<Shirt className="size-7" />}
      plannedPageNumber={6}
      description="Your wardrobe grid with filters by category, colour and style."
    />
  )
}
