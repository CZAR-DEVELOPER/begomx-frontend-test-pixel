/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_API_BASE_URL: string;
  readonly VITE_ORDERS_URL: string;
  readonly VITE_ORDERS_UPCOMING_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
