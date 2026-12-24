declare module "cloudflare:workers" {
  interface AccessCodesNamespace {
    get<T>(key: string, type: "json"): Promise<T | null>;
    put(key: string, value: string): Promise<void>;
  }

  /** Bindings and secrets this Worker uses. Any of them can be missing if the Worker is misconfigured. */
  export const env: {
    ACCESS_CODES: AccessCodesNamespace;
    SESSION_SECRET?: string;
    CODE_SECRET?: string;
  };
}
