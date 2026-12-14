import { useState, type ReactNode } from 'react'
import { Heart, Shirt, Sparkles } from 'lucide-react'
import {
  Button,
  Card,
  EmptyState,
  ErrorState,
  PageHeader,
  SkeletonOutfitCard,
  Tag,
  VerdictBadge,
} from '../../../design-system/components'
import { logger } from '../../../lib/logger'
import { colourSwatches } from '../designTokens'

function KitSection({ id, title, children }: { readonly id: string; readonly title: string; readonly children: ReactNode }) {
  return (
    <section aria-labelledby={id} className="space-y-3">
      <h2 id={id} className="font-display text-xl font-semibold text-ink-900">{title}</h2>
      {children}
    </section>
  )
}

const SIMULATED_LOADING_MS = 2000

/** Page 0 preview: the proposed look and every shared component in one place. */
export function DesignKitPage() {
  const [isSimulatingLoad, setIsSimulatingLoad] = useState(false)

  const simulateLoading = () => {
    logger.info('design_kit.simulate_loading.start', { durationMs: SIMULATED_LOADING_MS })
    setIsSimulatingLoad(true)
    window.setTimeout(() => {
      setIsSimulatingLoad(false)
      logger.info('design_kit.simulate_loading.end')
    }, SIMULATED_LOADING_MS)
  }

  return (
    <>
      <PageHeader title="Design kit" subtitle="Proposed look for Milan. Tell me what to change." />
      <div className="space-y-8 px-5">
        <KitSection id="kit-colours" title="Colours">
          <ul className="grid grid-cols-2 gap-3">
            {colourSwatches.map((swatch) => (
              <li key={swatch.name} className={`rounded-2xl p-3 ${swatch.swatchClassName} ${swatch.textClassName}`}>
                <p className="text-sm font-semibold">{swatch.name}</p>
                <p className="text-xs">{swatch.hex}</p>
                <p className="mt-2 text-xs">{swatch.usage}</p>
              </li>
            ))}
          </ul>
        </KitSection>

        <KitSection id="kit-type" title="Type">
          <Card>
            <p className="font-display text-3xl font-semibold">Fraunces for headings</p>
            <p className="mt-2 text-base">DM Sans for everything you read and tap. Clear at small sizes on a phone.</p>
            <p className="mt-1 text-sm text-ink-500">Secondary text, used for hints and details.</p>
          </Card>
        </KitSection>

        <KitSection id="kit-buttons" title="Buttons">
          <div className="flex flex-wrap gap-3">
            <Button leadingIcon={<Sparkles className="size-4" />}>Try it with my wardrobe</Button>
            <Button variant="secondary">Save outfit</Button>
            <Button variant="ghost">Cancel</Button>
            <Button variant="buy">Buy on site</Button>
            <Button variant="skip">Skip it</Button>
            <Button isLoading loadingLabel="Checking your wardrobe">Try it</Button>
            <Button disabled>Disabled</Button>
          </div>
        </KitSection>

        <KitSection id="kit-tags" title="Tags">
          <div className="flex flex-wrap gap-2">
            <Tag label="Top" />
            <Tag label="Olive green" tone="plum" />
            <Tag label="Casual" tone="marigold" />
          </div>
        </KitSection>

        <KitSection id="kit-verdicts" title="Verdicts">
          <VerdictBadge
            decision="buy"
            score={82}
            outfitsUnlocked={6}
            reason="Works with your denim, white sneakers and both cardigans."
          />
          <VerdictBadge
            decision="skip"
            score={24}
            outfitsUnlocked={0}
            reason="The neon shade clashes with the warm tones in most of your wardrobe."
          />
        </KitSection>

        <KitSection id="kit-loading" title="Loading">
          <p className="text-sm text-ink-500">Skeleton cards appear the instant you tap, so the screen is never blank.</p>
          <Button variant="secondary" onClick={simulateLoading} disabled={isSimulatingLoad}>
            Simulate a 2-second load
          </Button>
          <div className="grid grid-cols-2 gap-3">
            {isSimulatingLoad ? (
              <>
                <SkeletonOutfitCard />
                <SkeletonOutfitCard />
              </>
            ) : (
              <>
                <Card className="flex aspect-[3/4] items-center justify-center bg-plum-50">
                  <Shirt aria-hidden="true" className="size-10 text-plum-700" />
                  <span className="sr-only">Sample outfit 1</span>
                </Card>
                <Card className="flex aspect-[3/4] items-center justify-center bg-marigold-100">
                  <Shirt aria-hidden="true" className="size-10 text-marigold-600" />
                  <span className="sr-only">Sample outfit 2</span>
                </Card>
              </>
            )}
          </div>
        </KitSection>

        <KitSection id="kit-states" title="Empty and error states">
          <Card>
            <EmptyState
              icon={<Heart className="size-7" />}
              title="No saved outfits yet"
              description="When an outfit feels right, save it and it will wait for you here."
            />
          </Card>
          <Card>
            <ErrorState
              description="We couldn't reach the server. Check your connection and try again."
              onRetry={() => logger.info('design_kit.error_state.retry_clicked')}
            />
          </Card>
        </KitSection>
      </div>
    </>
  )
}
