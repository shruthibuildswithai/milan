import { useId, useState } from 'react'
import { useNavigate } from 'react-router'
import { routePaths } from '../../../app/routePaths'
import { AppHeader, Button } from '../../../design-system/components'
import { classNames } from '../../../lib/classNames'
import {
  bodyShapeOptions,
  DEFAULT_BODY_SHAPE,
  DEFAULT_HEIGHT_CM,
  DEFAULT_SKIN_TONE_ID,
  findSkinTone,
  MAXIMUM_HEIGHT_CM,
  MINIMUM_HEIGHT_CM,
  skinToneOptions,
  starterBasicsDescription,
  starterBasicsOutfit,
} from '../avatarOptions'
import { AvatarFigure } from '../components/AvatarFigure'
import { generateBasicAvatar } from '../mockAvatarService'
import type { BodyShape } from '../types'
import { useAvatar } from '../useAvatar'

/** PRD fallback: build an avatar from body shape, height and skin tone, with no photo. */
export function AvatarBasicPage() {
  const navigate = useNavigate()
  const { saveAvatar } = useAvatar()
  const heightInputId = useId()
  const [bodyShape, setBodyShape] = useState<BodyShape>(DEFAULT_BODY_SHAPE)
  const [heightCm, setHeightCm] = useState(DEFAULT_HEIGHT_CM)
  const [skinToneId, setSkinToneId] = useState(DEFAULT_SKIN_TONE_ID)
  const [isCreating, setIsCreating] = useState(false)

  const createAvatar = async () => {
    setIsCreating(true)
    const avatar = await generateBasicAvatar({ bodyShape, heightCm, skinToneId })
    saveAvatar(avatar)
    void navigate(routePaths.home, { replace: true })
  }

  const selectedShapeLabel = bodyShapeOptions.find((option) => option.value === bodyShape)?.label ?? ''

  return (
    <>
      <AppHeader title="Make a basic avatar" backFallbackPath={routePaths.avatarConsent} />
      <div className="px-5 pb-10">
        <div className="sticky top-0 z-10 -mx-5 bg-ivory-100/95 px-5 pb-3 backdrop-blur">
          <div className="flex h-56 items-end justify-center rounded-[var(--radius-card)] bg-plum-50 pb-2">
            <AvatarFigure
              bodyShape={bodyShape}
              heightCm={heightCm}
              skinToneId={skinToneId}
              outfit={starterBasicsOutfit}
              accessibleLabel={`Avatar preview: ${selectedShapeLabel} shape, ${heightCm} cm, ${findSkinTone(skinToneId).label.toLowerCase()} skin tone, wearing ${starterBasicsDescription}`}
              className="h-full"
            />
          </div>
        </div>

        <form
          className="mt-4 space-y-6"
          onSubmit={(event) => {
            event.preventDefault()
            void createAvatar()
          }}
        >
          <fieldset>
            <legend className="text-sm font-semibold text-ink-900">Body shape</legend>
            <div className="mt-2 grid grid-cols-1 gap-2">
              {bodyShapeOptions.map((option) => (
                <label
                  key={option.value}
                  className={classNames(
                    'flex min-h-12 cursor-pointer items-center gap-3 rounded-xl bg-ivory-50 px-3 py-2 ring-1',
                    bodyShape === option.value ? 'ring-2 ring-plum-700' : 'ring-ivory-300',
                  )}
                >
                  <input
                    type="radio"
                    name="body-shape"
                    value={option.value}
                    checked={bodyShape === option.value}
                    onChange={() => setBodyShape(option.value)}
                    className="size-5 accent-plum-700"
                  />
                  <span>
                    <span className="block text-sm font-semibold text-ink-900">{option.label}</span>
                    <span className="block text-xs text-ink-500">{option.description}</span>
                  </span>
                </label>
              ))}
            </div>
          </fieldset>

          <div>
            <div className="flex items-baseline justify-between">
              <label htmlFor={heightInputId} className="text-sm font-semibold text-ink-900">
                Height
              </label>
              <span className="text-sm font-semibold text-plum-700" aria-hidden="true">
                {heightCm} cm
              </span>
            </div>
            <input
              id={heightInputId}
              type="range"
              min={MINIMUM_HEIGHT_CM}
              max={MAXIMUM_HEIGHT_CM}
              step={1}
              value={heightCm}
              aria-valuetext={`${heightCm} centimetres`}
              onChange={(event) => setHeightCm(Number(event.target.value))}
              className="mt-3 h-11 w-full accent-plum-700"
            />
            <div className="flex justify-between text-xs text-ink-500" aria-hidden="true">
              <span>{MINIMUM_HEIGHT_CM} cm</span>
              <span>{MAXIMUM_HEIGHT_CM} cm</span>
            </div>
          </div>

          <fieldset>
            <legend className="text-sm font-semibold text-ink-900">Skin tone</legend>
            <div className="mt-2 flex flex-wrap gap-3">
              {skinToneOptions.map((tone) => (
                <label key={tone.id} className="cursor-pointer">
                  <input
                    type="radio"
                    name="skin-tone"
                    value={tone.id}
                    checked={skinToneId === tone.id}
                    onChange={() => setSkinToneId(tone.id)}
                    className="peer sr-only"
                  />
                  <span
                    aria-hidden="true"
                    className="block size-11 rounded-full ring-1 ring-ivory-300 ring-offset-2 ring-offset-ivory-100 peer-checked:ring-3 peer-checked:ring-plum-700 peer-focus-visible:outline-3 peer-focus-visible:outline-marigold-400"
                    style={{ backgroundColor: tone.hex }}
                  />
                  <span className="sr-only">{tone.label}</span>
                </label>
              ))}
            </div>
            <p className="mt-2 text-xs text-ink-500">{findSkinTone(skinToneId).label}</p>
          </fieldset>

          <Button type="submit" size="lg" isFullWidth isLoading={isCreating} loadingLabel="Creating your avatar">
            Create my avatar
          </Button>
        </form>
      </div>
    </>
  )
}
