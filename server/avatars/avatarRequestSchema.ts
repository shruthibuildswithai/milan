import { z } from 'zod'
import {
  BODY_SHAPES,
  EYE_COLOURS,
  EYE_SHAPES,
  EYEBROW_STYLES,
  HAIR_STYLES,
  MAXIMUM_HEIGHT_CM,
  MAXIMUM_PHOTO_DATA_URI_LENGTH,
  MINIMUM_HEIGHT_CM,
  SKIN_TONE_IDS,
} from '../../shared/avatarApi'

const PHOTO_DATA_URI_PATTERN = /^data:(image\/(?:jpeg|png|webp|heic|heif));base64,([A-Za-z0-9+/]+={0,2})$/

/** Never trust the client: every avatar request is checked here before anything is sent to the AI. */
export const createAvatarRequestSchema = z.discriminatedUnion('source', [
  z.object({
    source: z.literal('basic'),
    choices: z.object({
      bodyShape: z.enum(BODY_SHAPES),
      heightCm: z.number().int().min(MINIMUM_HEIGHT_CM).max(MAXIMUM_HEIGHT_CM),
      skinToneId: z.enum(SKIN_TONE_IDS),
      faceAndHair: z.object({
        hairStyle: z.enum(HAIR_STYLES),
        eyeShape: z.enum(EYE_SHAPES),
        eyeColour: z.enum(EYE_COLOURS),
        eyebrowStyle: z.enum(EYEBROW_STYLES),
      }),
    }),
  }),
  z.object({
    source: z.literal('photo'),
    photoDataUri: z.string().max(MAXIMUM_PHOTO_DATA_URI_LENGTH).regex(PHOTO_DATA_URI_PATTERN),
  }),
])

export function splitPhotoDataUri(photoDataUri: string): { readonly mimeType: string; readonly base64Data: string } {
  const match = PHOTO_DATA_URI_PATTERN.exec(photoDataUri)
  if (match === null || match[1] === undefined || match[2] === undefined) throw new Error('Photo is not a valid image data URI')
  return { mimeType: match[1], base64Data: match[2] }
}
