/// <reference types="vite/client" />

interface ImportMetaEnv {
    /** blog-api's base URL, e.g. http://localhost:5000 (no trailing slash, no /v1). */
    readonly VITE_API_URL?: string;
}

interface ImportMeta {
    readonly env: ImportMetaEnv;
}
