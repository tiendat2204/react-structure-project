import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios'
import { env } from '@/config/env'
import { API_ENDPOINTS } from '@/constants'
import { tokenStorage } from '@/lib/token-storage'
import type { ProblemDetails } from '@/types'

export const apiClient = axios.create({
  baseURL: env.apiBaseUrl,
  timeout: 30_000,
  headers: { 'Content-Type': 'application/json' }
})

// The refresh call uses its own instance so it never goes through the 401 retry below.
const refreshClient = axios.create({ baseURL: env.apiBaseUrl, timeout: 15_000 })

// ---------------------------------------------------------------------------
// Hook points. The app wires these in src/app/App.tsx so this module never imports the store.
// ---------------------------------------------------------------------------
type SessionExpiredHandler = () => void

let onSessionExpired: SessionExpiredHandler = () => undefined

/** Called once when a refresh is refused: clear the session and send the user to /login. */
export function setSessionExpiredHandler(handler: SessionExpiredHandler) {
  onSessionExpired = handler
}

/** Calls your refresh endpoint. Adjust the request/response shape to your backend. */
async function requestNewTokens(): Promise<string> {
  const refreshToken = tokenStorage.getRefreshToken()

  if (!refreshToken) throw new Error('No refresh token')

  const { data } = await refreshClient.post<{ accessToken: string; refreshToken?: string }>(
    API_ENDPOINTS.AUTH.REFRESH,
    { refreshToken }
  )

  tokenStorage.setTokens(data.accessToken, data.refreshToken)
  return data.accessToken
}

// Single flight: requests that fail together with 401 share one refresh call.
let refreshing: Promise<string> | null = null

function refreshAccessToken(): Promise<string> {
  refreshing ??= requestNewTokens().finally(() => {
    refreshing = null
  })
  return refreshing
}

apiClient.interceptors.request.use((config) => {
  const token = tokenStorage.getAccessToken()

  if (token && !config.headers.Authorization) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

const NO_REFRESH_PATHS = [API_ENDPOINTS.AUTH.LOGIN, API_ENDPOINTS.AUTH.REFRESH]

apiClient.interceptors.response.use(
  (response) => response,
  async (error: AxiosError) => {
    const original = error.config as (InternalAxiosRequestConfig & { _retry?: boolean }) | undefined

    if (
      !original ||
      error.response?.status !== 401 ||
      original._retry ||
      NO_REFRESH_PATHS.some((path) => original.url?.includes(path))
    ) {
      return Promise.reject(error)
    }

    original._retry = true

    try {
      const accessToken = await refreshAccessToken()

      original.headers.Authorization = `Bearer ${accessToken}`
      return apiClient(original)
    } catch (refreshError) {
      tokenStorage.clear()
      onSessionExpired()
      return Promise.reject(refreshError)
    }
  }
)

export interface ApiError extends ProblemDetails {
  message: string
}

/** Turns anything thrown by a request into one shape the UI can show. */
export function toApiError(error: unknown): ApiError {
  if (axios.isAxiosError(error)) {
    const body = error.response?.data as Partial<ProblemDetails> | undefined
    const status = error.response?.status ?? 0
    const title = body?.title ?? (status ? `Request failed (${status})` : 'Network error')

    return { ...body, status, title, message: body?.detail ?? title }
  }
  const message = error instanceof Error ? error.message : 'Unexpected error'

  return { status: 0, title: message, message }
}
