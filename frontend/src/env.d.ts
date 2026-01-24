/// <reference types="vite/client" />

// Optional: extend with your VITE_ variables for stronger typing
interface ImportMetaEnv {
  readonly VITE_API_URL?: string;
  readonly VITE_BACKEND_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
