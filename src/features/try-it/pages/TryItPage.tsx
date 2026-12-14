import { Sparkles } from 'lucide-react'
import { ComingSoonPage } from '../../ComingSoon'

export function TryItPage() {
  return (
    <ComingSoonPage
      title="Try it"
      subtitle="Paste a link from Myntra, Ajio or Instagram."
      icon={<Sparkles className="size-7" />}
      plannedPageNumber={1}
      description="Paste a product link and see it styled with your own clothes, with an honest Buy or Skip verdict."
    />
  )
}
