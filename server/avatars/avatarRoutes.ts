import { Hono } from 'hono'
import { bodyLimit } from 'hono/body-limit'
import type { ContentfulStatusCode } from 'hono/utils/http-status'
import { AVATAR_REQUEST_TIMEOUT_MS, MAXIMUM_PHOTO_DATA_URI_LENGTH, type AvatarApiErrorCode, type AvatarApiErrorResponse, type CreateAvatarResponse } from '../../shared/avatarApi'
import { logger } from '../../src/lib/logger'
import { buildBasicAvatarPrompt, buildPhotoAvatarPrompt } from './avatarPrompt'
import { createAvatarRequestSchema, splitPhotoDataUri } from './avatarRequestSchema'
import { GeminiRequestError, type GeminiImageClient } from './geminiImageClient'

/** The server stops waiting a little before the app does, so the app always gets a clear answer. */
const SERVER_TIMEOUT_MS = AVATAR_REQUEST_TIMEOUT_MS - 10_000

const userMessages: Record<AvatarApiErrorCode, string> = {
  'not-configured': "AI avatars aren't set up on this computer yet. Add your Google API key to the .env file and restart Milan.",
  'invalid-request': "Something about that request didn't look right. Please try again.",
  'ai-unavailable': "We couldn't reach the AI service right now. Please try again in a minute.",
  'ai-declined': "The AI couldn't make an avatar from this. Try a different photo, or make an avatar from your choices.",
  busy: 'The AI service is busy right now. Please try again in a minute.',
  timeout: 'Creating your avatar took too long. Please try again.',
}

function errorResponse(errorCode: AvatarApiErrorCode): AvatarApiErrorResponse {
  return { errorCode, message: userMessages[errorCode] }
}

function codeForGeminiError(error: GeminiRequestError): { readonly code: AvatarApiErrorCode; readonly httpStatus: ContentfulStatusCode } {
  if (error.httpStatus === 429) return { code: 'busy', httpStatus: 503 }
  // Bad or unbilled keys are a setup problem, not something the shopper can fix.
  if (error.httpStatus === 400 && /api key/i.test(error.message)) return { code: 'not-configured', httpStatus: 503 }
  if (error.httpStatus === 401 || error.httpStatus === 403) return { code: 'not-configured', httpStatus: 503 }
  return { code: 'ai-unavailable', httpStatus: 502 }
}

export function createAvatarRoutes(imageClient: GeminiImageClient | null): Hono {
  const routes = new Hono()

  routes.post(
    '/',
    bodyLimit({
      maxSize: MAXIMUM_PHOTO_DATA_URI_LENGTH + 64 * 1024,
      onError: (context) => context.json(errorResponse('invalid-request'), 413),
    }),
    async (context) => {
      const startedAt = Date.now()
      logger.info('api.avatars.create.entry')
      if (imageClient === null) {
        logger.warn('api.avatars.create.not_configured')
        return context.json(errorResponse('not-configured'), 503)
      }

      const parsed = createAvatarRequestSchema.safeParse(await context.req.json().catch(() => null))
      if (!parsed.success) {
        logger.warn('api.avatars.create.invalid', { issues: parsed.error.issues.map((issue) => issue.path.join('.')).join(',') })
        return context.json(errorResponse('invalid-request'), 400)
      }
      const avatarRequest = parsed.data
      logger.info('api.avatars.create.validated', { source: avatarRequest.source })

      const abortController = new AbortController()
      const timeoutId = setTimeout(() => abortController.abort(), SERVER_TIMEOUT_MS)
      try {
        const result =
          avatarRequest.source === 'basic'
            ? await imageClient.generateImage({ prompt: buildBasicAvatarPrompt(avatarRequest.choices), aspectRatio: '2:3' }, abortController.signal)
            : await imageClient.generateImage(
                { prompt: buildPhotoAvatarPrompt(), referenceImage: splitPhotoDataUri(avatarRequest.photoDataUri), aspectRatio: '2:3' },
                abortController.signal,
              )

        if (result.outcome === 'declined') {
          logger.warn('api.avatars.create.exit', { outcome: 'declined', reason: result.reason, durationMs: Date.now() - startedAt })
          return context.json(errorResponse('ai-declined'), 422)
        }
        const responseBody: CreateAvatarResponse = { imageDataUri: `data:${result.image.mimeType};base64,${result.image.base64Data}` }
        logger.info('api.avatars.create.exit', { outcome: 'image', source: avatarRequest.source, durationMs: Date.now() - startedAt })
        return context.json(responseBody, 200)
      } catch (error) {
        if (abortController.signal.aborted) {
          logger.error('api.avatars.create.exit', { outcome: 'timeout', durationMs: Date.now() - startedAt })
          return context.json(errorResponse('timeout'), 504)
        }
        if (error instanceof GeminiRequestError) {
          const { code, httpStatus } = codeForGeminiError(error)
          logger.error('api.avatars.create.exit', { outcome: code, upstreamStatus: error.httpStatus, durationMs: Date.now() - startedAt })
          return context.json(errorResponse(code), httpStatus)
        }
        logger.error('api.avatars.create.exit', { outcome: 'unexpected', message: error instanceof Error ? error.message : 'unknown' })
        return context.json(errorResponse('ai-unavailable'), 502)
      } finally {
        clearTimeout(timeoutId)
      }
    },
  )

  return routes
}
