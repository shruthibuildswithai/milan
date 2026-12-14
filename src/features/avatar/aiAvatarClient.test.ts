import { describe, expect, it, vi } from 'vitest'
import type { CreateAvatarRequest } from '../../../shared/avatarApi'
import { requestAiAvatar } from './aiAvatarClient'

const photoRequest: CreateAvatarRequest = { source: 'photo', photoDataUri: 'data:image/jpeg;base64,AAAA' }

function respondWith(body: unknown, status: number) {
  return vi.fn<typeof fetch>().mockResolvedValue(new Response(typeof body === 'string' ? body : JSON.stringify(body), { status }))
}

describe('requestAiAvatar', () => {
  it('posts to the Milan server and returns the image', async () => {
    const fetchImplementation = respondWith({ imageDataUri: 'data:image/png;base64,BBBB' }, 200)
    expect(await requestAiAvatar(photoRequest, fetchImplementation)).toEqual({ isSuccess: true, imageDataUri: 'data:image/png;base64,BBBB' })
    expect(fetchImplementation).toHaveBeenCalledWith('/api/avatars', expect.objectContaining({ method: 'POST', body: JSON.stringify(photoRequest) }))
  })

  it("passes on the server's friendly message", async () => {
    const result = await requestAiAvatar(photoRequest, respondWith({ errorCode: 'busy', message: 'Busy, try again.' }, 503))
    expect(result).toEqual({ isSuccess: false, errorCode: 'busy', message: 'Busy, try again.' })
  })

  it('treats a non-Milan error page as the server being off', async () => {
    const result = await requestAiAvatar(photoRequest, respondWith('Bad gateway', 502))
    expect(result).toMatchObject({ isSuccess: false, errorCode: 'unreachable' })
  })

  it('handles network failures', async () => {
    const result = await requestAiAvatar(photoRequest, vi.fn<typeof fetch>().mockRejectedValue(new TypeError('Failed to fetch')))
    expect(result).toMatchObject({ isSuccess: false, errorCode: 'unreachable' })
  })

  it('gives up after the time limit', async () => {
    const neverAnswers = vi.fn<typeof fetch>((_input, init) => new Promise((_resolve, reject) => init?.signal?.addEventListener('abort', () => reject(new Error('aborted')))))
    const result = await requestAiAvatar(photoRequest, neverAnswers, 5)
    expect(result).toMatchObject({ isSuccess: false, errorCode: 'timeout' })
  })
})
