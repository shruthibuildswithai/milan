import { Heart } from 'lucide-react'
import { ComingSoonPage } from '../../ComingSoon'

export function SavedOutfitsPage() {
  return (
    <ComingSoonPage
      title="Saved"
      subtitle="Outfits you loved, ready to wear again."
      icon={<Heart className="size-7" />}
      plannedPageNumber={9}
      description="Your saved try-on outfits will live here."
    />
  )
}
