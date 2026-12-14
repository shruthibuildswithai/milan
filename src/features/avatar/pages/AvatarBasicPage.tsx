import { useId, useState } from 'react'
import { useNavigate } from 'react-router'
import { routePaths } from '../../../app/routePaths'
import { AppHeader, Button, ChoiceChipGroup, InlineAlert } from '../../../design-system/components'
import { classNames } from '../../../lib/classNames'
import {
  bodyShapeOptions,
  DEFAULT_BODY_SHAPE,
  DEFAULT_HEIGHT_CM,
  DEFAULT_SKIN_TONE_ID,
  defaultFaceAndHair,
  eyebrowStyleOptions,
  eyeColourOptions,
  eyeShapeOptions,
  findSkinTone,
  hairStyleOptions,
  MAXIMUM_HEIGHT_CM,
  MINIMUM_HEIGHT_CM,
  skinToneOptions,
} from '../avatarOptions'
import { bodyShapeFromMeasurements, toCentimetres, validateMeasurement, type MeasurementField } from '../bodyMeasurements'
import { AvatarView } from '../components/AvatarView'
import { MeasurementsFields, type MeasurementErrors, type MeasurementInputs } from '../components/MeasurementsFields'
import { createAvatarFromChoices, type AvatarCreationOptions } from '../avatarService'
import type { AvatarProfile, BodyMeasurements, BodyShape, FaceAndHair, MeasurementUnit } from '../types'
import { useAvatar } from '../useAvatar'

type BodyInputMode = 'shape' | 'measurements'

const emptyMeasurements: MeasurementInputs = { bustCm: '', waistCm: '', hipsCm: '' }
const noMeasurementErrors: MeasurementErrors = { bustCm: null, waistCm: null, hipsCm: null }
const measurementFieldNames: ReadonlyArray<MeasurementField> = ['bustCm', 'waistCm', 'hipsCm']

/** PRD fallback: build an avatar without a photo, from body shape or measurements, plus face and hair choices. */
export function AvatarBasicPage() {
  const navigate = useNavigate()
  const { saveAvatar } = useAvatar()
  const heightInputId = useId()
  const [bodyInputMode, setBodyInputMode] = useState<BodyInputMode>('shape')
  const [chosenShape, setChosenShape] = useState<BodyShape>(DEFAULT_BODY_SHAPE)
  const [unit, setUnit] = useState<MeasurementUnit>('cm')
  const [measurementInputs, setMeasurementInputs] = useState<MeasurementInputs>(emptyMeasurements)
  const [measurementErrors, setMeasurementErrors] = useState<MeasurementErrors>(noMeasurementErrors)
  const [heightCm, setHeightCm] = useState(DEFAULT_HEIGHT_CM)
  const [skinToneId, setSkinToneId] = useState(DEFAULT_SKIN_TONE_ID)
  const [faceAndHair, setFaceAndHair] = useState<FaceAndHair>(defaultFaceAndHair)
  const [isCreating, setIsCreating] = useState(false)
  const [creationError, setCreationError] = useState<{ readonly message: string; readonly canContinueWithoutAi: boolean } | null>(null)
  const [aiAvatar, setAiAvatar] = useState<AvatarProfile | null>(null)

  const parsedMeasurements = (): BodyMeasurements | null => {
    const isValid = measurementFieldNames.every((field) => validateMeasurement(field, measurementInputs[field], unit) === null)
    if (!isValid) return null
    return {
      bustCm: Math.round(toCentimetres(Number(measurementInputs.bustCm), unit)),
      waistCm: Math.round(toCentimetres(Number(measurementInputs.waistCm), unit)),
      hipsCm: Math.round(toCentimetres(Number(measurementInputs.hipsCm), unit)),
    }
  }

  const measurements = bodyInputMode === 'measurements' ? parsedMeasurements() : null
  const bodyShape: BodyShape = measurements !== null ? bodyShapeFromMeasurements(measurements) : chosenShape

  const updateFaceAndHair = <Key extends keyof FaceAndHair>(key: Key, value: FaceAndHair[Key]) =>
    setFaceAndHair((current) => ({ ...current, [key]: value }))

  const acceptAvatar = (avatar: AvatarProfile) => {
    saveAvatar(avatar)
    void navigate(routePaths.home, { replace: true })
  }

  const createAvatar = async (options: AvatarCreationOptions = {}) => {
    if (bodyInputMode === 'measurements') {
      const nextErrors: MeasurementErrors = {
        bustCm: validateMeasurement('bustCm', measurementInputs.bustCm, unit),
        waistCm: validateMeasurement('waistCm', measurementInputs.waistCm, unit),
        hipsCm: validateMeasurement('hipsCm', measurementInputs.hipsCm, unit),
      }
      setMeasurementErrors(nextErrors)
      if (measurements === null) return
    }
    setIsCreating(true)
    setCreationError(null)
    const result = await createAvatarFromChoices(
      { bodyShape, heightCm, skinToneId, faceAndHair, ...(measurements !== null ? { measurements } : {}) },
      options,
    )
    setIsCreating(false)
    if (!result.isSuccess) {
      setCreationError({ message: result.message, canContinueWithoutAi: result.canContinueWithoutAi })
      return
    }
    // A realistic AI image gets a look first; the on-device version goes straight Home.
    if (result.avatar.imageDataUri !== undefined) setAiAvatar(result.avatar)
    else acceptAvatar(result.avatar)
  }

  if (aiAvatar !== null) {
    return (
      <>
        <AppHeader title="Make your avatar" backFallbackPath={routePaths.avatarConsent} />
        <div className="space-y-5 px-5 pb-10">
          <h2 className="font-display text-xl font-semibold text-ink-900">Here's your avatar</h2>
          <div className="flex h-[52dvh] max-h-[460px] items-end justify-center rounded-[var(--radius-card)] bg-plum-50 pb-4">
            <AvatarView avatar={aiAvatar} labelPrefix="Your new avatar" className="h-full max-w-full rounded-2xl" />
          </div>
          <div className="grid grid-cols-2 gap-3">
            <Button size="lg" variant="secondary" onClick={() => setAiAvatar(null)}>
              Change choices
            </Button>
            <Button size="lg" onClick={() => acceptAvatar(aiAvatar)}>
              Looks good
            </Button>
          </div>
        </div>
      </>
    )
  }

  return (
    <>
      <AppHeader title="Make your avatar" backFallbackPath={routePaths.avatarConsent} />
      <div className="px-5 pb-10">
        <div className="sticky top-0 z-10 -mx-5 bg-ivory-100/95 px-5 pb-3 backdrop-blur">
          <div className="flex h-48 items-center justify-center rounded-[var(--radius-card)] bg-plum-50">
            <AvatarView
              avatar={{ source: 'basic', bodyShape, heightCm, skinToneId, faceAndHair, createdAt: '' }}
              labelPrefix="Avatar preview"
              className="h-full"
            />
          </div>
        </div>

        <form
          noValidate
          className="mt-4 space-y-7"
          onSubmit={(event) => {
            event.preventDefault()
            void createAvatar()
          }}
        >
          <section aria-labelledby="body-heading" className="space-y-4">
            <h2 id="body-heading" className="font-display text-lg font-semibold text-ink-900">Your body</h2>
            <div role="group" aria-label="Describe your body by" className="grid grid-cols-2 gap-1 rounded-full bg-ivory-200 p-1">
              {(['shape', 'measurements'] as const).map((mode) => (
                <button
                  key={mode}
                  type="button"
                  aria-pressed={bodyInputMode === mode}
                  onClick={() => setBodyInputMode(mode)}
                  className={classNames(
                    'min-h-10 rounded-full text-sm font-semibold',
                    bodyInputMode === mode ? 'bg-ivory-50 text-plum-700 shadow-[var(--shadow-card)]' : 'text-ink-700',
                  )}
                >
                  {mode === 'shape' ? 'Body shape' : 'Measurements'}
                </button>
              ))}
            </div>

            {bodyInputMode === 'shape' ? (
              <fieldset>
                <legend className="sr-only">Body shape</legend>
                <div className="grid grid-cols-1 gap-2">
                  {bodyShapeOptions.map((option) => (
                    <label
                      key={option.value}
                      className={classNames(
                        'flex min-h-12 cursor-pointer items-center gap-3 rounded-xl bg-ivory-50 px-3 py-2 ring-1',
                        chosenShape === option.value ? 'ring-2 ring-plum-700' : 'ring-ivory-300',
                      )}
                    >
                      <input
                        type="radio"
                        name="body-shape"
                        value={option.value}
                        checked={chosenShape === option.value}
                        onChange={() => setChosenShape(option.value)}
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
            ) : (
              <MeasurementsFields
                unit={unit}
                onUnitChange={(nextUnit) => {
                  setUnit(nextUnit)
                  setMeasurementErrors(noMeasurementErrors)
                }}
                values={measurementInputs}
                errors={measurementErrors}
                onValueChange={(field, value) => {
                  setMeasurementInputs((current) => ({ ...current, [field]: value }))
                  setMeasurementErrors((current) => ({ ...current, [field]: null }))
                }}
              />
            )}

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
          </section>

          <section aria-labelledby="face-heading" className="space-y-5">
            <h2 id="face-heading" className="font-display text-lg font-semibold text-ink-900">Face and hair</h2>
            <ChoiceChipGroup
              legend="Hairstyle"
              name="hair-style"
              options={hairStyleOptions}
              selectedValue={faceAndHair.hairStyle}
              onChange={(value) => updateFaceAndHair('hairStyle', value)}
            />
            <ChoiceChipGroup
              legend="Eye shape"
              name="eye-shape"
              options={eyeShapeOptions}
              selectedValue={faceAndHair.eyeShape}
              onChange={(value) => updateFaceAndHair('eyeShape', value)}
            />
            <ChoiceChipGroup
              legend="Eye colour"
              name="eye-colour"
              options={eyeColourOptions.map((option) => ({ value: option.value, label: option.label, swatchHex: option.hex }))}
              selectedValue={faceAndHair.eyeColour}
              onChange={(value) => updateFaceAndHair('eyeColour', value)}
            />
            <ChoiceChipGroup
              legend="Eyebrows"
              name="eyebrow-style"
              options={eyebrowStyleOptions}
              selectedValue={faceAndHair.eyebrowStyle}
              onChange={(value) => updateFaceAndHair('eyebrowStyle', value)}
            />
          </section>

          {creationError !== null && (
            <div className="space-y-2">
              <InlineAlert message={creationError.message} />
              {creationError.canContinueWithoutAi && (
                <Button size="lg" variant="secondary" isFullWidth onClick={() => void createAvatar({ isAiSkipped: true })}>
                  Continue without the AI picture
                </Button>
              )}
            </div>
          )}
          <Button type="submit" size="lg" isFullWidth isLoading={isCreating} loadingLabel="Creating your avatar">
            {creationError !== null ? 'Try again' : 'Create my avatar'}
          </Button>
          {isCreating && <p className="text-center text-sm text-ink-500" role="status">This can take up to 20 seconds.</p>}
        </form>
      </div>
    </>
  )
}
