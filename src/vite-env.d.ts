/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_PHOENIX_GLB?: string
  readonly VITE_USE_SKETCHFAB_PHOENIX?: string
}

interface ImportMeta {
  readonly env: ImportMetaEnv
}
