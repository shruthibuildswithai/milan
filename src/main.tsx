import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/fraunces'
import '@fontsource-variable/dm-sans'
import '@fontsource/tiro-devanagari-hindi/devanagari-400.css'
import './index.css'
import { App } from './app/App'
import { logger } from './lib/logger'

const rootElement = document.getElementById('root')
if (!rootElement) {
  throw new Error('Milan could not start: the #root element is missing from index.html.')
}

logger.info('app.start', { userAgent: navigator.userAgent, viewportWidth: window.innerWidth })

createRoot(rootElement).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
