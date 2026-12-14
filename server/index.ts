import { serve } from '@hono/node-server'
import { logger } from '../src/lib/logger'
import { createServerApp } from './app'
import { readServerConfig } from './config'

/** Reads secrets from the local .env file (never committed). Missing is fine: the server starts without AI. */
function loadLocalEnvFile(): void {
  try {
    process.loadEnvFile('.env')
    logger.info('server.env_loaded')
  } catch {
    logger.warn('server.env_missing', { hint: 'No .env file found, so AI avatars are off.' })
  }
}

loadLocalEnvFile()
const config = readServerConfig()
const app = createServerApp({ config })

serve({ fetch: app.fetch, port: config.port, hostname: '127.0.0.1' }, (info) => {
  logger.info('server.started', { port: info.port, isAiConfigured: config.geminiApiKey !== null, imageModel: config.geminiImageModel })
  if (config.geminiApiKey === null) {
    logger.warn('server.ai_not_configured', { hint: 'Copy .env.example to .env and add GEMINI_API_KEY, then restart.' })
  }
})
