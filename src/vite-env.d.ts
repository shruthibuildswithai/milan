/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_ROUTER_MODE?: 'browser' | 'memory'
  /** 'mock' makes avatars on the device without AI (used by the shareable preview and tests). */
  readonly VITE_AVATAR_SERVICE?: 'ai' | 'mock'
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
