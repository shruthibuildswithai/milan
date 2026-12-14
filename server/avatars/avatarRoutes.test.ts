// @vitest-environment node
import { describe, expect, it, vi } from 'vitest'
import type { CreateAvatarRequest } from '../../shared/avatarApi'
import { createServerApp } from '../app'
import type { ServerConfig } from '../config'
import { GeminiRequestError, type GeminiImageClient, type GenerateImageResult } from './geminiImageClient'

const config: ServerConfig = { port: 8787, geminiApiKey: 'test-key', geminiImageModel: 'test-model', geminiBaseUrl: 'https://gemini.test/v1' }

const basicRequest: CreateAvatarRequest = {
  source: 'basic',
  choices: {
    bodyShape: 'hourglass',
    heightCm: 160,
    skinToneId: 'medium',
    faceAndHair: { hairStyle: 'curly', eyeShape: 'almond', eyeColour: 'brown', eyebrowStyle: 'thick' },
  },
}

function fakeClient(behaviour: () => Promise<GenerateImageResult>): GeminiImageClient & { generateImage: ReturnType<typeof vi.fn> } {
  return { generateImage: vi.fn(behaviour) }
}

function postAvatar(imageClient: GeminiImageClient | null, body: unknown) {
  const app = createServerApp({ config, imageClient })
  return app.request('/api/avatars', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) })
}

describe('POST /api/avatars', () => {
  it('returns the generated image as a data URI', async () => {
    const client = fakeClient(() => Promise.resolve({ outcome: 'image', image: { mimeType: 'image/png', base64Data: 'AAAA' } }))
    const response = await postAvatar(client, basicRequest)
    expect(response.status).toBe(200)
    expect(await response.json()).toEqual({ imageDataUri: 'data:image/png;base64,AAAA' })
    expect(client.generateImage).toHaveBeenCalledWith(expect.objectContaining({ aspectRatio: '2:3', prompt: expect.stringContaining('curly') }), expect.anything())
  })

  it('passes the photo to the AI as a reference image', async () => {
    const client = fakeClient(() => Promise.resolve({ outcome: 'image', image: { mimeType: 'image/png', base64Data: 'AAAA' } }))
    const response = await postAvatar(client, { source: 'photo', photoDataUri: 'data:image/jpeg;base64,QkJCQg==' })
    expect(response.status).toBe(200)
    expect(client.generateImage).toHaveBeenCalledWith(
      expect.objectContaining({ referenceImage: { mimeType: 'image/jpeg', base64Data: 'QkJCQg==' } }),
      expect.anything(),
    )
  })

  it.each([
    ['an unknown body shape', { ...basicRequest, choices: { ...basicRequest.choices, bodyShape: 'triangle' } }],
    ['an impossible height', { ...basicRequest, choices: { ...basicRequest.choices, heightCm: 400 } }],
    ['a file that is not an image', { source: 'photo', photoDataUri: 'data:application/pdf;base64,AAAA' }],
    ['an empty body', null],
  ])('rejects %s without calling the AI', async (_case, body) => {
    const client = fakeClient(() => Promise.resolve({ outcome: 'declined', reason: 'unused' }))
    const response = await postAvatar(client, body)
    expect(response.status).toBe(400)
    expect(await response.json()).toMatchObject({ errorCode: 'invalid-request' })
    expect(client.generateImage).not.toHaveBeenCalled()
  })

  it('says AI is not set up when there is no key', async () => {
    const response = await postAvatar(null, basicRequest)
    expect(response.status).toBe(503)
    expect(await response.json()).toMatchObject({ errorCode: 'not-configured' })
  })

  it.each([
    [new GeminiRequestError(429, 'Resource exhausted'), 503, 'busy'],
    [new GeminiRequestError(400, 'API key not valid'), 503, 'not-configured'],
    [new GeminiRequestError(403, 'Billing required'), 503, 'not-configured'],
    [new GeminiRequestError(500, 'Internal'), 502, 'ai-unavailable'],
  ])('maps Google error %s to a friendly answer', async (error, expectedStatus, expectedCode) => {
    const response = await postAvatar(fakeClient(() => Promise.reject(error)), basicRequest)
    expect(response.status).toBe(expectedStatus)
    expect(await response.json()).toMatchObject({ errorCode: expectedCode })
  })

  it('explains when the AI declines', async () => {
    const response = await postAvatar(fakeClient(() => Promise.resolve({ outcome: 'declined', reason: 'SAFETY' })), basicRequest)
    expect(response.status).toBe(422)
    expect(await response.json()).toMatchObject({ errorCode: 'ai-declined' })
  })

  it('reports in health whether AI is configured', async () => {
    const response = await createServerApp({ config: { ...config, geminiApiKey: null } }).request('/api/health')
    expect(await response.json()).toEqual({ isOk: true, isAiConfigured: false })
  })
})
