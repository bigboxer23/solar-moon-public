/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_PRICE_MO?: string;
  readonly VITE_PRICE_YR?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
