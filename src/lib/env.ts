/**
 * Centralized environment access. Extend as you add server-only secrets (BFF).
 */
export const env = {
  apiBaseUrl: process.env.NEXT_PUBLIC_API_BASE_URL ?? "",
} as const;
