import { logger } from '../../lib/logger'
import { DEFAULT_BODY_SHAPE, DEFAULT_HEIGHT_CM, DEFAULT_SKIN_TONE_ID } from './avatarOptions'
import type { AvatarProfile } from './types'

/**
 * Prototype-only stand-in for the avatar AI (Phase B). Nothing leaves the device.
 * Real check: the photo must be portrait (taller than wide), as a full-body shot is.
 * Demo triggers in the file name, so every state can be tried:
 * - "dark" → too dark, "group" → several people, "fail" → avatar generation fails.
 */
export const MAXIMUM_PHOTO_BYTES = 15 * 1024 * 1024
const MINIMUM_PORTRAIT_RATIO = 1.2

export type PhotoProblem = 'not-an-image' | 'too-large' | 'not-full-body' | 'too-dark' | 'several-people' | 'unreadable'

export type PhotoCheckResult = { readonly isUsable: true } | { readonly isUsable: false; readonly problem: PhotoProblem }

export type AvatarGenerationResult =
  | { readonly isSuccess: true; readonly avatar: AvatarProfile }
  | { readonly isSuccess: false; readonly message: string }

export const photoProblemMessages: Record<PhotoProblem, { readonly title: string; readonly tip: string }> = {
  'not-an-image': { title: "That file isn't a photo", tip: 'Choose a JPG, PNG or HEIC photo.' },
  'too-large': { title: 'That photo is too large', tip: 'Choose a photo under 15 MB.' },
  'not-full-body': { title: "We can't see your full body", tip: 'Stand back so your head and feet are both in the frame, and hold the phone upright.' },
  'too-dark': { title: 'This photo is too dark', tip: 'Stand facing a window or a bright light.' },
  'several-people': { title: 'We can see more than one person', tip: 'Take a photo with just you in it.' },
  unreadable: { title: "We couldn't open that photo", tip: 'Try a different photo.' },
}

export interface ImageDimensions {
  readonly width: number
  readonly height: number
}

type ImageDimensionReader = (photo: File) => Promise<ImageDimensions>

const readImageDimensionsInBrowser: ImageDimensionReader = (photo) =>
  new Promise((resolve, reject) => {
    const objectUrl = URL.createObjectURL(photo)
    const image = new Image()
    image.onload = () => {
      resolve({ width: image.naturalWidth, height: image.naturalHeight })
      URL.revokeObjectURL(objectUrl)
    }
    image.onerror = () => {
      URL.revokeObjectURL(objectUrl)
      reject(new Error('Image could not be decoded'))
    }
    image.src = objectUrl
  })

type PhotoUrlCreator = (photo: File) => Promise<string>

let readImageDimensions: ImageDimensionReader = readImageDimensionsInBrowser
/**
 * Reads the photo into a data URI so it shows everywhere, including the sandboxed one-tap preview,
 * which can block blob: addresses. It stays in memory on the device only.
 */
const readPhotoAsDataUri: PhotoUrlCreator = (photo) =>
  new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => (typeof reader.result === 'string' ? resolve(reader.result) : reject(new Error('Unexpected reader result')))
    reader.onerror = () => reject(new Error('Photo could not be read'))
    reader.readAsDataURL(photo)
  })

let createPhotoUrl: PhotoUrlCreator = readPhotoAsDataUri
let simulatedGenerationMs = 3000
let simulatedCheckMs = 600

/** Tests replace the browser image decoder and remove the waits. */
export function configureMockAvatarServiceForTests(options: {
  readonly imageDimensionReader: ImageDimensionReader
  readonly photoUrlCreator: PhotoUrlCreator
  readonly latencyMs: number
}): void {
  readImageDimensions = options.imageDimensionReader
  createPhotoUrl = options.photoUrlCreator
  simulatedGenerationMs = options.latencyMs
  simulatedCheckMs = options.latencyMs
}

const wait = (milliseconds: number) => new Promise<void>((resolve) => setTimeout(resolve, milliseconds))

export async function checkBodyPhoto(photo: File): Promise<PhotoCheckResult> {
  logger.info('avatar.photo_check.start', { type: photo.type, sizeKb: Math.round(photo.size / 1024) })
  if (!photo.type.startsWith('image/')) return reject('not-an-image')
  if (photo.size > MAXIMUM_PHOTO_BYTES) return reject('too-large')

  let dimensions: ImageDimensions
  try {
    dimensions = await readImageDimensions(photo)
  } catch {
    return reject('unreadable')
  }
  await wait(simulatedCheckMs)

  const lowerCaseName = photo.name.toLowerCase()
  if (lowerCaseName.includes('dark')) return reject('too-dark')
  if (lowerCaseName.includes('group')) return reject('several-people')
  if (dimensions.height / dimensions.width < MINIMUM_PORTRAIT_RATIO) return reject('not-full-body')

  logger.info('avatar.photo_check.passed', { width: dimensions.width, height: dimensions.height })
  return { isUsable: true }
}

function reject(problem: PhotoProblem): PhotoCheckResult {
  logger.warn('avatar.photo_check.failed', { problem })
  return { isUsable: false, problem }
}

export async function generateAvatarFromPhoto(photo: File): Promise<AvatarGenerationResult> {
  logger.info('avatar.generate.start', { source: 'photo' })
  await wait(simulatedGenerationMs)
  if (photo.name.toLowerCase().includes('fail')) {
    logger.error('avatar.generate.failed', { source: 'photo' })
    return { isSuccess: false, message: "We couldn't create your avatar this time." }
  }
  let photoUrl: string
  try {
    photoUrl = await createPhotoUrl(photo)
  } catch {
    logger.error('avatar.generate.failed', { source: 'photo', reason: 'photo_unreadable' })
    return { isSuccess: false, message: "We couldn't open that photo. Try a different one." }
  }
  logger.info('avatar.generate.success', { source: 'photo' })
  return {
    isSuccess: true,
    avatar: {
      source: 'photo',
      photoUrl,
      bodyShape: DEFAULT_BODY_SHAPE,
      heightCm: DEFAULT_HEIGHT_CM,
      skinToneId: DEFAULT_SKIN_TONE_ID,
      createdAt: new Date().toISOString(),
    },
  }
}

export async function generateBasicAvatar(avatar: Omit<AvatarProfile, 'source' | 'createdAt'>): Promise<AvatarProfile> {
  logger.info('avatar.generate.start', { source: 'basic', bodyShape: avatar.bodyShape })
  await wait(Math.min(simulatedGenerationMs, 1200))
  logger.info('avatar.generate.success', { source: 'basic' })
  return { ...avatar, source: 'basic', createdAt: new Date().toISOString() }
}
