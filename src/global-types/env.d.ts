/// <reference types="@rsbuild/core/types" />

interface ImportMetaEnv {
  readonly API_BASE_URL: string;
  readonly WS_URL: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}