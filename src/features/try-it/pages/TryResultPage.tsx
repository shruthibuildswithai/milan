import { routePaths } from '../../../app/routePaths'
import { PlaceholderPage } from '../../prototype/PlaceholderPage'

export function TryResultPage() {
  return (
    <PlaceholderPage
      title="Try it with my wardrobe"
      backFallbackPath={routePaths.home}
      purpose="Help you decide with confidence whether to buy."
      plannedContents={[
        'Your avatar wearing the item, with a carousel of looks (up to 2 on Free, 3–4 on Premium)',
        '"Pairs with N pieces you own" and the pieces used in each look',
        'Product card with price and site',
        '"Why it works" note (Premium; locked teaser on Free)',
        'Save look, Save all, and Buy on the shopping site',
        '"Solo star" message when it pairs with nothing you own',
      ]}
    />
  )
}
