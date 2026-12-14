export interface ServerConfig {
  readonly port: number
  /** Null when the key hasn't been set up yet; AI routes then answer "not configured". */
  readonly geminiApiKey: string | null
  readonly geminiImageModel: string
  readonly geminiBaseUrl: string
}

const DEFAULT_PORT = 8787
/** Google's Nano Banana 3 image model (about US$0.034 per 1K image, Dec 2026). */
const DEFAULT_IMAGE_MODEL = 'gemini-nano-banana-3'

export function readServerConfig(environment: NodeJS.ProcessEnv = process.env): ServerConfig {
  const rawKey = environment.GEMINI_API_KEY?.trim() ?? ''
  const rawPort = Number(environment.MILAN_SERVER_PORT)
  return {
    port: Number.isInteger(rawPort) && rawPort > 0 ? rawPort : DEFAULT_PORT,
    geminiApiKey: rawKey === '' ? null : rawKey,
    geminiImageModel: environment.GEMINI_IMAGE_MODEL?.trim() || DEFAULT_IMAGE_MODEL,
    geminiBaseUrl: environment.GEMINI_BASE_URL?.trim() || 'https://generativelanguage.googleapis.com/v1',
  }
}
