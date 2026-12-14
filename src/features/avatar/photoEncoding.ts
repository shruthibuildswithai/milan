import { logger } from '../../lib/logger'

/** Long edge sent to the AI. Plenty for a 1K avatar, and keeps uploads small on mobile data. */
const MAXIMUM_SENT_EDGE_PX = 1536
const SENT_JPEG_QUALITY = 0.88

export type PhotoEncoder = (photo: File) => Promise<string>

function readFileAsDataUri(photo: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader()
    reader.onload = () => (typeof reader.result === 'string' ? resolve(reader.result) : reject(new Error('Unexpected reader result')))
    reader.onerror = () => reject(new Error('Photo could not be read'))
    reader.readAsDataURL(photo)
  })
}

/**
 * Turns the chosen photo into a data URI for the AI, shrinking it first when the browser can decode it.
 * Falls back to the original file (for example, HEIC on browsers that can't draw it).
 */
export const encodePhotoForAi: PhotoEncoder = async (photo) => {
  const objectUrl = URL.createObjectURL(photo)
  try {
    const image = new Image()
    await new Promise<void>((resolve, reject) => {
      image.onload = () => resolve()
      image.onerror = () => reject(new Error('Image could not be decoded'))
      image.src = objectUrl
    })
    const scale = Math.min(1, MAXIMUM_SENT_EDGE_PX / Math.max(image.naturalWidth, image.naturalHeight))
    const canvas = document.createElement('canvas')
    canvas.width = Math.round(image.naturalWidth * scale)
    canvas.height = Math.round(image.naturalHeight * scale)
    const drawingContext = canvas.getContext('2d')
    if (drawingContext === null) throw new Error('Canvas unavailable')
    drawingContext.drawImage(image, 0, 0, canvas.width, canvas.height)
    const dataUri = canvas.toDataURL('image/jpeg', SENT_JPEG_QUALITY)
    logger.info('avatar.photo_encoded', { width: canvas.width, height: canvas.height, sizeKb: Math.round(dataUri.length / 1024) })
    return dataUri
  } catch (error) {
    logger.warn('avatar.photo_encode.fallback', { message: error instanceof Error ? error.message : 'unknown' })
    return readFileAsDataUri(photo)
  } finally {
    URL.revokeObjectURL(objectUrl)
  }
}
