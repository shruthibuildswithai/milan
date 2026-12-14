import { logger } from '../../lib/logger'
import { DEFAULT_BODY_SHAPE, DEFAULT_HEIGHT_CM, DEFAULT_SKIN_TONE_ID } from './avatarOptions'
import { isAiSetupProblem, requestAiAvatar } from './aiAvatarClient'
import { generateAvatarFromPhoto as generateOnDeviceAvatarFromPhoto, generateBasicAvatar as generateOnDeviceBasicAvatar } from './mockAvatarService'
import { encodePhotoForAi, type PhotoEncoder } from './photoEncoding'
import type { AvatarGenerationResult, BasicAvatarInput } from './types'

/**
 * The one place pages ask for an avatar. With AI on, it asks Milan's server (Google's image model);
 * with AI off (the shareable preview, or the user chose to carry on without it) it makes one on the device.
 */
export type AvatarServiceMode = 'ai' | 'on-device'

let avatarServiceMode: AvatarServiceMode = import.meta.env.VITE_AVATAR_SERVICE === 'mock' ? 'on-device' : 'ai'
let fetchForAvatars: typeof fetch = (input, init) => fetch(input, init)
let encodePhoto: PhotoEncoder = encodePhotoForAi

export function configureAvatarServiceForTests(options: {
  readonly mode: AvatarServiceMode
  readonly fetchImplementation?: typeof fetch
  readonly photoEncoder?: PhotoEncoder
}): void {
  avatarServiceMode = options.mode
  if (options.fetchImplementation !== undefined) fetchForAvatars = options.fetchImplementation
  if (options.photoEncoder !== undefined) encodePhoto = options.photoEncoder
}

export interface AvatarCreationOptions {
  /** The user chose to carry on without the AI picture after a setup problem. */
  readonly isAiSkipped?: boolean
}

function isAiWanted(options: AvatarCreationOptions): boolean {
  return avatarServiceMode === 'ai' && options.isAiSkipped !== true
}

export async function createAvatarFromPhoto(photo: File, options: AvatarCreationOptions = {}): Promise<AvatarGenerationResult> {
  if (!isAiWanted(options)) return generateOnDeviceAvatarFromPhoto(photo)

  let photoDataUri: string
  try {
    photoDataUri = await encodePhoto(photo)
  } catch {
    logger.error('avatar.photo_encode.failed')
    return { isSuccess: false, message: "We couldn't read that photo. Try a different one.", canContinueWithoutAi: false }
  }
  const result = await requestAiAvatar({ source: 'photo', photoDataUri }, fetchForAvatars)
  if (!result.isSuccess) return { isSuccess: false, message: result.message, canContinueWithoutAi: isAiSetupProblem(result.errorCode) }

  // Photo avatars don't ask for body details yet, so they start from the usual defaults.
  return {
    isSuccess: true,
    avatar: {
      source: 'photo',
      bodyShape: DEFAULT_BODY_SHAPE,
      heightCm: DEFAULT_HEIGHT_CM,
      skinToneId: DEFAULT_SKIN_TONE_ID,
      imageDataUri: result.imageDataUri,
      createdAt: new Date().toISOString(),
    },
  }
}

export async function createAvatarFromChoices(input: BasicAvatarInput, options: AvatarCreationOptions = {}): Promise<AvatarGenerationResult> {
  if (!isAiWanted(options)) return { isSuccess: true, avatar: await generateOnDeviceBasicAvatar(input) }

  const faceAndHair = input.faceAndHair
  if (faceAndHair === undefined) {
    logger.error('avatar.basic.missing_face_and_hair')
    return { isSuccess: false, message: 'Choose your face and hair options first.', canContinueWithoutAi: false }
  }
  const result = await requestAiAvatar(
    { source: 'basic', choices: { bodyShape: input.bodyShape, heightCm: input.heightCm, skinToneId: input.skinToneId, faceAndHair } },
    fetchForAvatars,
  )
  if (!result.isSuccess) return { isSuccess: false, message: result.message, canContinueWithoutAi: isAiSetupProblem(result.errorCode) }
  return { isSuccess: true, avatar: { ...input, source: 'basic', imageDataUri: result.imageDataUri, createdAt: new Date().toISOString() } }
}
