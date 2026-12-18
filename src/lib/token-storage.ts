import Cookies from 'js-cookie'
import { TOKEN_KEYS } from '@/constants'

const cookieOptions: Cookies.CookieAttributes = {
  path: '/',
  sameSite: 'lax',
  secure: typeof window !== 'undefined' && window.location.protocol === 'https:'
}

/** Where the access and refresh tokens live. Swap the body for localStorage or memory if you prefer. */
export const tokenStorage = {
  getAccessToken: () => Cookies.get(TOKEN_KEYS.ACCESS),
  getRefreshToken: () => Cookies.get(TOKEN_KEYS.REFRESH),
  setTokens(accessToken: string, refreshToken?: string) {
    Cookies.set(TOKEN_KEYS.ACCESS, accessToken, cookieOptions)
    if (refreshToken) Cookies.set(TOKEN_KEYS.REFRESH, refreshToken, cookieOptions)
  },
  clear() {
    Cookies.remove(TOKEN_KEYS.ACCESS, { path: '/' })
    Cookies.remove(TOKEN_KEYS.REFRESH, { path: '/' })
  }
}
