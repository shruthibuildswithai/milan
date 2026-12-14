import type { BasicAvatarChoices, BodyShape, EyebrowStyle, EyeColour, EyeShape, HairStyle, SkinToneId } from '../../shared/avatarApi'

const bodyShapeWords: Record<BodyShape, string> = {
  rectangle: 'a straight, balanced figure with shoulders, waist and hips of similar width',
  pear: 'a pear-shaped figure with hips noticeably wider than her shoulders',
  hourglass: 'an hourglass figure with balanced shoulders and hips and a defined waist',
  apple: 'an apple-shaped figure with a fuller midsection and slimmer legs',
  'inverted-triangle': 'an inverted-triangle figure with shoulders wider than her hips',
}

const skinToneWords: Record<SkinToneId, string> = {
  'very-light': 'very fair',
  light: 'fair',
  medium: 'medium wheatish',
  tan: 'tan, golden-brown',
  deep: 'deep brown',
  'very-deep': 'very deep brown',
}

const hairStyleWords: Record<HairStyle, string> = {
  'long-straight': 'long straight',
  'long-wavy': 'long wavy',
  curly: 'voluminous curly',
  'shoulder-length': 'shoulder-length',
  bob: 'chin-length bob',
  pixie: 'short pixie-cut',
  bun: 'a neatly tied-up bun of',
  braid: 'a long single braid of',
}

const eyeShapeWords: Record<EyeShape, string> = {
  almond: 'almond-shaped',
  round: 'round',
  hooded: 'hooded',
  monolid: 'monolid',
  upturned: 'upturned',
  downturned: 'downturned',
}

const eyeColourWords: Record<EyeColour, string> = {
  'dark-brown': 'dark brown',
  brown: 'brown',
  hazel: 'hazel',
  green: 'green',
  grey: 'grey',
  blue: 'blue',
}

const eyebrowWords: Record<EyebrowStyle, string> = {
  'soft-arch': 'softly arched',
  'high-arch': 'high-arched',
  straight: 'straight',
  rounded: 'rounded',
  thick: 'thick, full',
  thin: 'thin, defined',
}

function heightWords(heightCm: number): string {
  if (heightCm < 152) return 'petite'
  if (heightCm < 165) return 'average height'
  if (heightCm < 175) return 'tall'
  return 'very tall'
}

/** PRD starter basics, plus framing that keeps every avatar consistent and try-on ready. */
const STARTER_OUTFIT_AND_FRAMING =
  'wearing a plain fitted white crew-neck t-shirt, mid-blue straight-leg jeans and clean white sneakers. ' +
  'Full-body photo, head to toe fully in frame including the feet, standing straight facing the camera, arms relaxed at her sides, ' +
  'natural friendly expression, plain light-grey seamless studio background, soft even lighting, realistic skin texture, ' +
  'photorealistic fashion catalogue photograph, no text, no logos.'

export function buildBasicAvatarPrompt(choices: BasicAvatarChoices): string {
  const { faceAndHair } = choices
  const hairPhrase = `${hairStyleWords[faceAndHair.hairStyle]} dark hair`
  return (
    `Create a photorealistic image. A young Indian woman in her twenties with ${skinToneWords[choices.skinToneId]} skin, ${heightWords(choices.heightCm)} ` +
    `(about ${choices.heightCm} cm), ${bodyShapeWords[choices.bodyShape]}. ` +
    `She has ${hairPhrase}, ${eyeShapeWords[faceAndHair.eyeShape]} ${eyeColourWords[faceAndHair.eyeColour]} eyes ` +
    `and ${eyebrowWords[faceAndHair.eyebrowStyle]} eyebrows. She is ${STARTER_OUTFIT_AND_FRAMING}`
  )
}

export function buildPhotoAvatarPrompt(): string {
  return (
    'Create a photorealistic image of the exact same woman shown in the attached photo. Keep her face, facial features, ' +
    'skin tone, hair and body proportions exactly as they are; do not slim, reshape or beautify her. Show only her, alone, ' +
    `${STARTER_OUTFIT_AND_FRAMING}`
  )
}
