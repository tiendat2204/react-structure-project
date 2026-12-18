/**
 * Typed access to build-time environment variables. Add a key here and in
 * `src/vite-env.d.ts` and `.env.example` together.
 */
export const env = {
  appTitle: import.meta.env.VITE_APP_TITLE ?? 'React Structure Project',
  apiBaseUrl: import.meta.env.VITE_API_BASE_URL ?? '/api/v1',
  useMocks: import.meta.env.VITE_USE_MOCKS !== 'false'
} as const
