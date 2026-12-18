import { QueryClient } from '@tanstack/react-query'
import axios from 'axios'

/** Retry only failures that may pass: no response, timeouts, rate limits and 5xx. A 4xx answers the same twice. */
export function isTransientError(error: unknown): boolean {
  const status = axios.isAxiosError(error) ? error.response?.status : undefined

  if (typeof status !== 'number') return true
  return status >= 500 || status === 408 || status === 429
}

export const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      staleTime: 60_000,
      gcTime: 10 * 60_000,
      retry: (failureCount, error) => failureCount < 2 && isTransientError(error),
      refetchOnWindowFocus: false
    },
    mutations: {
      retry: 0
    }
  }
})
