// @vitest-environment node
import { describe, expect, it, vi } from 'vitest'
import { createGeminiImageClient, GeminiRequestError } from './geminiImageClient'

function jsonResponse(body: unknown, status = 200): Response {
  return new Response(JSON.stringify(body), { status, headers: { 'Content-Type': 'application/json' } })
}

function clientReturning(response: Response) {
  const fetchImplementation = vi.fn<typeof fetch>().mockResolvedValue(response)
  const client = createGeminiImageClient({ apiKey: 'test-key', model: 'test-model', baseUrl: 'https://gemini.test/v1', fetchImplementation })
  return { client, fetchImplementation }
}

describe('Gemini image client', () => {
  it('sends the prompt, reference photo and image settings, with the key only in the header', async () => {
    const { client, fetchImplementation } = clientReturning(
      jsonResponse({ candidates: [{ content: { parts: [{ text: 'thinking', thought: true }, { inlineData: { mimeType: 'image/png', data: 'AAAA' } }] } }] }),
    )
    const result = await client.generateImage({ prompt: 'a woman', referenceImage: { mimeType: 'image/jpeg', base64Data: 'BBBB' }, aspectRatio: '2:3' })

    expect(result).toEqual({ outcome: 'image', image: { mimeType: 'image/png', base64Data: 'AAAA' } })
    const [url, init] = fetchImplementation.mock.calls[0] ?? []
    expect(url).toBe('https://gemini.test/v1/models/test-model:generateContent')
    expect(url).not.toContain('test-key')
    expect(new Headers(init?.headers).get('x-goog-api-key')).toBe('test-key')
    const sentBody = JSON.parse(String(init?.body)) as { contents: Array<{ parts: unknown[] }>; generationConfig: unknown }
    expect(sentBody.contents[0]?.parts).toEqual([{ text: 'a woman' }, { inline_data: { mime_type: 'image/jpeg', data: 'BBBB' } }])
    expect(sentBody.generationConfig).toEqual({ responseModalities: ['TEXT', 'IMAGE'], imageConfig: { aspectRatio: '2:3', imageSize: '1K' } })
  })

  it('reports a decline when no image comes back', async () => {
    const { client } = clientReturning(jsonResponse({ promptFeedback: { blockReason: 'SAFETY' } }))
    expect(await client.generateImage({ prompt: 'x', aspectRatio: '2:3' })).toEqual({ outcome: 'declined', reason: 'SAFETY' })
  })

  it('throws with the HTTP status when Google returns an error', async () => {
    const { client } = clientReturning(jsonResponse({ error: { message: 'API key not valid' } }, 400))
    const failure = client.generateImage({ prompt: 'x', aspectRatio: '2:3' })
    await expect(failure).rejects.toBeInstanceOf(GeminiRequestError)
    await expect(failure).rejects.toMatchObject({ httpStatus: 400, message: 'API key not valid' })
  })
})
