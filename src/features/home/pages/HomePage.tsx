import { Link, useNavigate } from 'react-router'
import { Plus, UserRound } from 'lucide-react'
import { routePaths } from '../../../app/routePaths'
import { AppHeader, IconButton, MilanLogo, Tag } from '../../../design-system/components'
import { starterBasicsDescription, starterBasicsOutfit } from '../../avatar/avatarOptions'
import { AvatarFigure } from '../../avatar/components/AvatarFigure'
import { useAvatar } from '../../avatar/useAvatar'
import { PasteLinkBar } from '../../try-it/components/PasteLinkBar'

const SAMPLE_PREVIEW_ID = 'sample-preview'

export function HomePage() {
  const navigate = useNavigate()
  const { avatar } = useAvatar()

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
        {avatar !== null ? (
          <div className="relative flex h-[60dvh] max-h-[560px] items-end justify-center rounded-[var(--radius-card)] bg-plum-50 pb-4">
            <div className="absolute left-3 top-3">
              <Tag label="Starter" tone="marigold" />
            </div>
            <AvatarFigure
              bodyShape={avatar.bodyShape}
              heightCm={avatar.heightCm}
              skinToneId={avatar.skinToneId}
              outfit={starterBasicsOutfit}
              accessibleLabel={`Your avatar wearing starter basics: ${starterBasicsDescription}`}
              className="h-full"
            />
          </div>
        ) : (
          <div className="flex h-[60dvh] max-h-[560px] flex-col items-center justify-center gap-3 rounded-[var(--radius-card)] border border-dashed border-plum-100 bg-plum-50 px-6 text-center">
            <UserRound aria-hidden="true" className="size-24 text-plum-500" strokeWidth={1} />
            <p className="font-display text-lg font-semibold text-ink-900">You don't have an avatar yet</p>
            <p className="text-sm text-ink-700">Make one to see outfits on a body like yours.</p>
            <Link
              to={routePaths.avatarConsent}
              className="inline-flex min-h-11 items-center rounded-full bg-plum-700 px-5 text-sm font-semibold text-ivory-50"
            >
              Create your avatar
            </Link>
          </div>
        )}
        <p className="mt-3 text-center text-xs text-ink-500">Today's look, Save look and the clothing drawers are built in the Home page.</p>
      </section>
    </>
  )
}
