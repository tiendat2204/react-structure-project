export const TOKEN_KEYS = {
  ACCESS: 'access_token',
  REFRESH: 'refresh_token'
} as const

/** API paths, relative to `VITE_API_BASE_URL`. */
export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    REFRESH: '/auth/refresh',
    LOGOUT: '/auth/logout',
    ME: '/auth/me'
  },
  EXAMPLES: {
    LIST: '/examples',
    DETAIL: (id: string) => `/examples/${id}`
  }
} as const

export const DEFAULT_PAGE_SIZE = 10
