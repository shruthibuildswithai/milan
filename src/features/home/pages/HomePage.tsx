import { useNavigate } from 'react-router'
import { Plus, UserRound } from 'lucide-react'
import { routePaths } from '../../../app/routePaths'
import { AppHeader, IconButton, MilanLogo } from '../../../design-system/components'
import { PasteLinkBar } from '../../try-it/components/PasteLinkBar'

const SAMPLE_PREVIEW_ID = 'sample-preview'

export function HomePage() {
  const navigate = useNavigate()
  return (
    <>
      <AppHeader
        title={<MilanLogo />}
        action={
          <IconButton
            label="Add clothes"
            tone="filled"
            icon={<Plus className="size-6" />}
            onClick={() => void navigate(routePaths.wardrobeAdd)}
          />
        }
      />
      <PasteLinkBar onValidLink={() => void navigate(routePaths.tryResult(SAMPLE_PREVIEW_ID))} />
      <section aria-labelledby="avatar-heading" className="px-5">
        <h2 id="avatar-heading" className="sr-only">Your avatar</h2>
        <div className="flex h-[60dvh] max-h-[560px] flex-col items-center justify-center gap-3 rounded-[var(--radius-card)] border border-dashed border-plum-100 bg-plum-50 text-center">
          <UserRound aria-hidden="true" className="size-24 text-plum-500" strokeWidth={1} />
          <p className="max-w-56 text-sm text-ink-700">
            Your avatar, today's look and the Tops, Bottoms, Layers and Shoes drawers are built in the Home page.
          </p>
        </div>
      </section>
    </>
  )
}
