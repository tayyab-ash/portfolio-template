/// <reference types="vite/client" />

declare const __BUILD_DATE__: string;

interface ImportMetaEnv {
  /** Optional form endpoint (Formspree, Getform, your own API). See README. */
  readonly VITE_CONTACT_ENDPOINT?: string;
  /** Optional URL of the "ask" Cloudflare Worker (…/ask). When empty, the hero terminal is a static demo. */
  readonly VITE_ASK_URL?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
