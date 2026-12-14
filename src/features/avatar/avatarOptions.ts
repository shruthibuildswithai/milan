import { MAXIMUM_HEIGHT_CM, MINIMUM_HEIGHT_CM } from '../../../shared/avatarApi'
import type { BodyShape, EyebrowStyle, EyeColour, EyeShape, FaceAndHair, HairStyle, SkinToneId, SkinToneOption } from './types'

export { MAXIMUM_HEIGHT_CM, MINIMUM_HEIGHT_CM }

export interface ChoiceOption<Value extends string> {
  readonly value: Value
  readonly label: string
  readonly description?: string
}

export const bodyShapeOptions: ReadonlyArray<ChoiceOption<BodyShape>> = [
  { value: 'rectangle', label: 'Straight', description: 'Shoulders, waist and hips about the same width' },
  { value: 'pear', label: 'Pear', description: 'Hips wider than shoulders' },
  { value: 'hourglass', label: 'Hourglass', description: 'Balanced shoulders and hips, defined waist' },
  { value: 'apple', label: 'Apple', description: 'Fuller middle, slimmer legs' },
  { value: 'inverted-triangle', label: 'Inverted triangle', description: 'Shoulders wider than hips' },
]

export const hairStyleOptions: ReadonlyArray<ChoiceOption<HairStyle>> = [
  { value: 'long-straight', label: 'Long straight' },
  { value: 'long-wavy', label: 'Long wavy' },
  { value: 'curly', label: 'Curly' },
  { value: 'shoulder-length', label: 'Shoulder length' },
  { value: 'bob', label: 'Bob' },
  { value: 'pixie', label: 'Pixie' },
  { value: 'bun', label: 'Bun' },
  { value: 'braid', label: 'Braid' },
]

export const eyeShapeOptions: ReadonlyArray<ChoiceOption<EyeShape>> = [
  { value: 'almond', label: 'Almond' },
  { value: 'round', label: 'Round' },
  { value: 'hooded', label: 'Hooded' },
  { value: 'monolid', label: 'Monolid' },
  { value: 'upturned', label: 'Upturned' },
  { value: 'downturned', label: 'Downturned' },
]

export const eyeColourOptions: ReadonlyArray<ChoiceOption<EyeColour> & { readonly hex: string }> = [
  { value: 'dark-brown', label: 'Dark brown', hex: '#3B2418' },
  { value: 'brown', label: 'Brown', hex: '#6B4226' },
  { value: 'hazel', label: 'Hazel', hex: '#8E7540' },
  { value: 'green', label: 'Green', hex: '#5E7D4A' },
  { value: 'grey', label: 'Grey', hex: '#7D8A93' },
  { value: 'blue', label: 'Blue', hex: '#4C78A8' },
]

export const eyebrowStyleOptions: ReadonlyArray<ChoiceOption<EyebrowStyle>> = [
  { value: 'soft-arch', label: 'Soft arch' },
  { value: 'high-arch', label: 'High arch' },
  { value: 'straight', label: 'Straight' },
  { value: 'rounded', label: 'Rounded' },
  { value: 'thick', label: 'Thick' },
  { value: 'thin', label: 'Thin' },
]

export const skinToneOptions: ReadonlyArray<SkinToneOption> = [
  { id: 'very-light', label: 'Very light', hex: '#F3D3BD' },
  { id: 'light', label: 'Light', hex: '#E5B48F' },
  { id: 'medium', label: 'Medium', hex: '#C98E66' },
  { id: 'tan', label: 'Tan', hex: '#A86F4C' },
  { id: 'deep', label: 'Deep', hex: '#7E4E33' },
  { id: 'very-deep', label: 'Very deep', hex: '#5A3825' },
]

export const DEFAULT_HEIGHT_CM = 160
export const DEFAULT_SKIN_TONE_ID: SkinToneId = 'medium'
export const DEFAULT_BODY_SHAPE: BodyShape = 'hourglass'
export const defaultFaceAndHair: FaceAndHair = {
  hairStyle: 'long-straight',
  eyeShape: 'almond',
  eyeColour: 'dark-brown',
  eyebrowStyle: 'soft-arch',
}

/** PRD: new avatars start in starter basics. */
export const starterBasicsDescription = 'white tee, blue jeans and white sneakers'

export function findSkinTone(skinToneId: string): SkinToneOption {
  return skinToneOptions.find((option) => option.id === skinToneId) ?? skinToneOptions[2] ?? { id: 'medium', label: 'Medium', hex: '#C98E66' }
}

export function labelFor<Value extends string>(options: ReadonlyArray<ChoiceOption<Value>>, value: Value): string {
  return options.find((option) => option.value === value)?.label ?? value
}
