/// <reference types="vitest/config" />
import tailwindcss from '@tailwindcss/vite'
import react from '@vitejs/plugin-react'
import { defineConfig } from 'vite'

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    // The app calls Milan's local server (which holds the Google key) through the same address.
    proxy: { '/api': `http://127.0.0.1:${process.env['MILAN_SERVER_PORT'] ?? '8787'}` },
  },
  test: {
    environment: 'jsdom',
    globals: true,
    setupFiles: ['./src/test/setup.ts'],
    css: false,
    env: { VITE_AVATAR_SERVICE: 'mock' },
  },
})
