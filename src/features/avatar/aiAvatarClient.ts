import {
  AVATAR_REQUEST_TIMEOUT_MS,
  type AvatarApiErrorCode,
  type AvatarApiErrorResponse,
  type CreateAvatarRequest,
  type CreateAvatarResponse,
} from '../../../shared/avatarApi'
import { logger } from '../../lib/logger'

/** Avatar requests go to Milan's own local server, which holds the Google key. The key never reaches the app. */
const AVATARS_ENDPOINT = '/api/avatars'

/** 'unreachable' means the Milan server isn't running (for example, only the web part was started). */
export type AiAvatarErrorCode = AvatarApiErrorCode | 'unreachable'

export type AiAvatarResult =
  | { readonly isSuccess: true; readonly imageDataUri: string }
  | { readonly isSuccess: false; readonly errorCode: AiAvatarErrorCode; readonly message: string }

const fallbackMessages: Record<AiAvatarErrorCode, string> = {
  'not-configured': "AI avatars aren't set up on this computer yet.",
  'invalid-request': "Something about that request didn't look right. Please try again.",
  'ai-unavailable': "We couldn't reach the AI service right now. Please try again in a minute.",
  'ai-declined': "The AI couldn't make an avatar from this. Try a different photo, or make an avatar from your choices.",
  busy: 'The AI service is busy right now. Please try again in a minute.',
  timeout: 'Creating your avatar took too long. Please try again.',
  unreachable: "We couldn't reach the Milan server. Start Milan with npm run dev and try again.",
}

const knownErrorCodes = new Set<string>(Object.keys(fallbackMessages))

function isAvatarApiErrorResponse(body: unknown): body is AvatarApiErrorResponse {
  if (typeof body !== 'object' || body === null) return false
  const candidate = body as Record<string, unknown>
  return typeof candidate['errorCode'] === 'string' && knownErrorCodes.has(candidate['errorCode']) && typeof candidate['message'] === 'string'
}

function isCreateAvatarResponse(body: unknown): body is CreateAvatarResponse {
  if (typeof body !== 'object' || body === null) return false
  const imageDataUri = (body as Record<string, unknown>)['imageDataUri']
  return typeof imageDataUri === 'string' && imageDataUri.startsWith('data:image/')
}

function failure(errorCode: AiAvatarErrorCode, message = fallbackMessages[errorCode]): AiAvatarResult {
  return { isSuccess: false, errorCode, message }
}

export async function requestAiAvatar(
  avatarRequest: CreateAvatarRequest,
  fetchImplementation: typeof fetch = fetch,
  timeoutMs: number = AVATAR_REQUEST_TIMEOUT_MS,
): Promise<AiAvatarResult> {
  const startedAt = Date.now()
  logger.info('avatar.ai_request.start', { source: avatarRequest.source })
  const abortController = new AbortController()
  const timeoutId = setTimeout(() => abortController.abort(), timeoutMs)

  try {
    const response = await fetchImplementation(AVATARS_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(avatarRequest),
      signal: abortController.signal,
    })
    const body: unknown = await response.json().catch(() => null)

    if (response.ok && isCreateAvatarResponse(body)) {
      logger.info('avatar.ai_request.success', { source: avatarRequest.source, durationMs: Date.now() - startedAt })
      return { isSuccess: true, imageDataUri: body.imageDataUri }
    }
    if (isAvatarApiErrorResponse(body)) {
      logger.warn('avatar.ai_request.failed', { errorCode: body.errorCode, httpStatus: response.status })
      return failure(body.errorCode, body.message)
    }
    // A response that isn't from the Milan server (for example, the dev proxy's "server down" page).
    logger.error('avatar.ai_request.unexpected_response', { httpStatus: response.status })
    return failure(response.status >= 500 ? 'unreachable' : 'ai-unavailable')
  } catch (error) {
    if (abortController.signal.aborted) {
      logger.error('avatar.ai_request.timeout', { durationMs: Date.now() - startedAt })
      return failure('timeout')
    }
    logger.error('avatar.ai_request.network_error', { message: error instanceof Error ? error.message : 'unknown' })
    return failure('unreachable')
  } finally {
    clearTimeout(timeoutId)
  }
}

/** Setup problems the shopper can't fix by retrying; the app offers to carry on without the AI picture. */
export function isAiSetupProblem(errorCode: AiAvatarErrorCode): boolean {
  return errorCode === 'not-configured' || errorCode === 'unreachable'
}
