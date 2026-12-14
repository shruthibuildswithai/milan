/**
 * Contract between the Milan app and the Milan server for AI avatars.
 * Shared by both sides so request and response shapes can't drift.
 */
export const BODY_SHAPES = ['rectangle', 'pear', 'hourglass', 'apple', 'inverted-triangle'] as const
export const HAIR_STYLES = ['long-straight', 'long-wavy', 'curly', 'shoulder-length', 'bob', 'pixie', 'bun', 'braid'] as const
export const EYE_SHAPES = ['almond', 'round', 'hooded', 'monolid', 'upturned', 'downturned'] as const
export const EYE_COLOURS = ['dark-brown', 'brown', 'hazel', 'green', 'grey', 'blue'] as const
export const EYEBROW_STYLES = ['soft-arch', 'high-arch', 'straight', 'rounded', 'thick', 'thin'] as const
export const SKIN_TONE_IDS = ['very-light', 'light', 'medium', 'tan', 'deep', 'very-deep'] as const

export type BodyShape = (typeof BODY_SHAPES)[number]
export type HairStyle = (typeof HAIR_STYLES)[number]
export type EyeShape = (typeof EYE_SHAPES)[number]
export type EyeColour = (typeof EYE_COLOURS)[number]
export type EyebrowStyle = (typeof EYEBROW_STYLES)[number]
export type SkinToneId = (typeof SKIN_TONE_IDS)[number]

export const MINIMUM_HEIGHT_CM = 140
export const MAXIMUM_HEIGHT_CM = 190
/** Photos are sent as base64 data URIs (about a third larger than the file); this allows roughly a 10 MB photo. */
export const MAXIMUM_PHOTO_DATA_URI_LENGTH = 14 * 1024 * 1024
/** Image generation usually takes 5 to 20 seconds; the app gives up after this. */
export const AVATAR_REQUEST_TIMEOUT_MS = 90_000

export interface FaceAndHairChoices {
  readonly hairStyle: HairStyle
  readonly eyeShape: EyeShape
  readonly eyeColour: EyeColour
  readonly eyebrowStyle: EyebrowStyle
}

export interface BasicAvatarChoices {
  readonly bodyShape: BodyShape
  readonly heightCm: number
  readonly skinToneId: SkinToneId
  readonly faceAndHair: FaceAndHairChoices
}

export type CreateAvatarRequest =
  | { readonly source: 'basic'; readonly choices: BasicAvatarChoices }
  | { readonly source: 'photo'; readonly photoDataUri: string }

export interface CreateAvatarResponse {
  /** The generated avatar as a data URI. It is returned directly and never stored on a public link. */
  readonly imageDataUri: string
}

export type AvatarApiErrorCode = 'not-configured' | 'invalid-request' | 'ai-unavailable' | 'ai-declined' | 'busy' | 'timeout'

export interface AvatarApiErrorResponse {
  readonly errorCode: AvatarApiErrorCode
  readonly message: string
}
