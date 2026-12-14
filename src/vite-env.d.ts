/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_ROUTER_MODE?: 'browser' | 'memory'
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
