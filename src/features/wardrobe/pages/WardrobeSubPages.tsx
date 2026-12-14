import { routePaths } from '../../../app/routePaths'
import { PlaceholderPage } from '../../prototype/PlaceholderPage'

export function WardrobeAddPage() {
  return (
    <PlaceholderPage
      title="Add your wardrobe"
      backFallbackPath={routePaths.wardrobe}
      purpose="Add many pieces at once, then check the tags before saving."
      plannedContents={[
        'Pick up to 30 photos',
        'Progress count while processing ("12 of 20")',
        'Review grid with editable tag chips and an Exclude toggle',
        'Add all button fixed at the bottom; "3 skipped" banner if some photos fail',
      ]}
    />
  )
}

export function WardrobeItemPage() {
  return (
    <PlaceholderPage
      title="Item"
      backFallbackPath={routePaths.wardrobe}
      purpose="See and manage one piece you own."
      plannedContents={[
        'Large image and inline-editable tags',
        'Times worn and "Used in N looks"',
        'Suggested pairings',
        'Style this on avatar, Mark as worn today, Delete',
      ]}
    />
  )
}
