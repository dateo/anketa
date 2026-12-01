/// <reference types="vite/client" />

interface ImportMetaEnv {
  /** Sentry DSN for the browser; Sentry stays off when unset */
  readonly VITE_SENTRY_DSN?: string;
  /** catalog shown when no ?catalog= parameter is given (default: bsi2023) */
  readonly VITE_DEFAULT_CATALOG?: string;
  /** PlantUML server for plantuml code blocks; unset keeps them as code (no data leaves the browser) */
  readonly VITE_PLANTUML_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
