import { Hono } from 'hono'
import { createAvatarRoutes } from './avatars/avatarRoutes'
import { createGeminiImageClient, type GeminiImageClient } from './avatars/geminiImageClient'
import type { ServerConfig } from './config'

export interface CreateServerAppOptions {
  readonly config: ServerConfig
  /** Tests pass a fake; otherwise built from the config's key. */
  readonly imageClient?: GeminiImageClient | null
}

export function createServerApp({ config, imageClient }: CreateServerAppOptions): Hono {
  const resolvedImageClient =
    imageClient !== undefined
      ? imageClient
      : config.geminiApiKey === null
        ? null
        : createGeminiImageClient({ apiKey: config.geminiApiKey, model: config.geminiImageModel, baseUrl: config.geminiBaseUrl })

  const app = new Hono()
  app.get('/api/health', (context) => context.json({ isOk: true, isAiConfigured: resolvedImageClient !== null }))
  app.route('/api/avatars', createAvatarRoutes(resolvedImageClient))
  return app
}
