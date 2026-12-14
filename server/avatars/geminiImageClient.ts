import { logger } from '../../src/lib/logger'

/**
 * Minimal client for Google's Gemini image generation (Nano Banana), via the REST generateContent API.
 * The API key stays on the server and is never logged.
 */

export interface InlineImage {
  readonly mimeType: string
  readonly base64Data: string
}

export interface GenerateImageRequest {
  readonly prompt: string
  readonly referenceImage?: InlineImage
  readonly aspectRatio: '2:3'
}

export type GenerateImageResult =
  | { readonly outcome: 'image'; readonly image: InlineImage }
  | { readonly outcome: 'declined'; readonly reason: string }

export class GeminiRequestError extends Error {
  readonly httpStatus: number

  constructor(httpStatus: number, message: string) {
    super(message)
    this.name = 'GeminiRequestError'
    this.httpStatus = httpStatus
  }
}

export interface GeminiImageClient {
  generateImage(request: GenerateImageRequest, abortSignal?: AbortSignal): Promise<GenerateImageResult>
}

interface GeminiImageClientOptions {
  readonly apiKey: string
  readonly model: string
  readonly baseUrl: string
  readonly fetchImplementation?: typeof fetch
}

type JsonObject = Record<string, unknown>

function isObject(value: unknown): value is JsonObject {
  return typeof value === 'object' && value !== null
}

function findImagePart(body: JsonObject): InlineImage | null {
  const candidates = Array.isArray(body.candidates) ? body.candidates : []
  for (const candidate of candidates) {
    if (!isObject(candidate) || !isObject(candidate.content) || !Array.isArray(candidate.content.parts)) continue
    for (const part of candidate.content.parts) {
      if (!isObject(part) || part.thought === true) continue
      const inline = isObject(part.inlineData) ? part.inlineData : isObject(part.inline_data) ? part.inline_data : null
      if (inline !== null && typeof inline.data === 'string' && inline.data !== '') {
        const mimeType = typeof inline.mimeType === 'string' ? inline.mimeType : typeof inline.mime_type === 'string' ? inline.mime_type : 'image/jpeg'
        return { mimeType, base64Data: inline.data }
      }
    }
  }
  return null
}

function findDeclineReason(body: JsonObject): string {
  if (isObject(body.promptFeedback) && typeof body.promptFeedback.blockReason === 'string') return body.promptFeedback.blockReason
  const firstCandidate = Array.isArray(body.candidates) ? body.candidates[0] : undefined
  if (isObject(firstCandidate) && typeof firstCandidate.finishReason === 'string') return firstCandidate.finishReason
  return 'NO_IMAGE'
}

function describeErrorBody(body: unknown): string {
  if (isObject(body) && isObject(body.error) && typeof body.error.message === 'string') return body.error.message
  return 'Gemini request failed'
}

export function createGeminiImageClient({ apiKey, model, baseUrl, fetchImplementation = fetch }: GeminiImageClientOptions): GeminiImageClient {
  return {
    async generateImage(request, abortSignal) {
      const startedAt = Date.now()
      const parts: JsonObject[] = [{ text: request.prompt }]
      if (request.referenceImage !== undefined) {
        parts.push({ inline_data: { mime_type: request.referenceImage.mimeType, data: request.referenceImage.base64Data } })
      }
      logger.info('gemini.generate.request', {
        model,
        promptLength: request.prompt.length,
        hasReferenceImage: request.referenceImage !== undefined,
        aspectRatio: request.aspectRatio,
      })

      const response = await fetchImplementation(`${baseUrl}/models/${encodeURIComponent(model)}:generateContent`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'x-goog-api-key': apiKey },
        body: JSON.stringify({
          contents: [{ parts }],
          generationConfig: { responseModalities: ['TEXT', 'IMAGE'], imageConfig: { aspectRatio: request.aspectRatio, imageSize: '1K' } },
        }),
        ...(abortSignal !== undefined ? { signal: abortSignal } : {}),
      })
      const body: unknown = await response.json().catch(() => null)
      const durationMs = Date.now() - startedAt

      if (!response.ok || !isObject(body)) {
        logger.warn('gemini.generate.http_error', { httpStatus: response.status, durationMs, message: describeErrorBody(body) })
        throw new GeminiRequestError(response.status, describeErrorBody(body))
      }

      const image = findImagePart(body)
      if (image === null) {
        const reason = findDeclineReason(body)
        logger.warn('gemini.generate.declined', { reason, durationMs })
        return { outcome: 'declined', reason }
      }
      logger.info('gemini.generate.success', { mimeType: image.mimeType, approximateKb: Math.round((image.base64Data.length * 3) / 4 / 1024), durationMs })
      return { outcome: 'image', image }
    },
  }
}
