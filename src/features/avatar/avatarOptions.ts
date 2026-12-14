import type { BodyShape, OutfitColours, SkinToneOption } from './types'

export const bodyShapeOptions: ReadonlyArray<{ readonly value: BodyShape; readonly label: string; readonly description: string }> = [
  { value: 'rectangle', label: 'Straight', description: 'Shoulders, waist and hips about the same width' },
  { value: 'pear', label: 'Pear', description: 'Hips wider than shoulders' },
  { value: 'hourglass', label: 'Hourglass', description: 'Balanced shoulders and hips, defined waist' },
  { value: 'apple', label: 'Apple', description: 'Fuller middle, slimmer legs' },
  { value: 'inverted-triangle', label: 'Inverted triangle', description: 'Shoulders wider than hips' },
]

export const skinToneOptions: ReadonlyArray<SkinToneOption> = [
  { id: 'very-light', label: 'Very light', hex: '#F3D3BD' },
  { id: 'light', label: 'Light', hex: '#E5B48F' },
  { id: 'medium', label: 'Medium', hex: '#C98E66' },
  { id: 'tan', label: 'Tan', hex: '#A86F4C' },
  { id: 'deep', label: 'Deep', hex: '#7E4E33' },
  { id: 'very-deep', label: 'Very deep', hex: '#5A3825' },
]

export const MINIMUM_HEIGHT_CM = 140
export const MAXIMUM_HEIGHT_CM = 190
export const DEFAULT_HEIGHT_CM = 160
export const DEFAULT_SKIN_TONE_ID = 'medium'
export const DEFAULT_BODY_SHAPE: BodyShape = 'hourglass'

/** PRD: new avatars start in starter basics (white tee, blue jeans, white sneakers). */
export const starterBasicsOutfit: OutfitColours = { top: '#FFFFFF', bottom: '#4A6FA5', shoes: '#F4F4F2' }
export const starterBasicsDescription = 'white tee, blue jeans and white sneakers'

export function findSkinTone(skinToneId: string): SkinToneOption {
  return skinToneOptions.find((option) => option.id === skinToneId) ?? skinToneOptions[2] ?? { id: 'medium', label: 'Medium', hex: '#C98E66' }
}
