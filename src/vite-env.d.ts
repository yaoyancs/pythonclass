/// <reference types="vite/client" />

declare module '*.py?raw' {
  const src: string;
  export default src;
}
interface ImportMetaEnv {
  readonly VITE_LLM_BASE_URL?: string;
  readonly VITE_LLM_API_KEY?: string;
  readonly VITE_LLM_MODEL?: string;
}
interface ImportMeta {
  readonly env: ImportMetaEnv;
}
