import { create } from 'zustand'
import { tokenStorage } from '@/lib/token-storage'
import type { User } from '@/features/auth/types/auth.types'

interface AuthState {
  user: User | null
  isAuthenticated: boolean
  permissions: string[]

  /** Store tokens and the signed-in user after a successful login. */
  signIn: (payload: { user: User; accessToken: string; refreshToken?: string }) => void
  setUser: (user: User) => void
  logout: () => void
  hasPermission: (permission: string) => boolean
}

export const useAuthStore = create<AuthState>((set, get) => ({
  user: null,
  // A token left from an earlier visit counts as signed in; the first 401 refreshes it or ends the session.
  isAuthenticated: !!tokenStorage.getAccessToken(),
  permissions: [],

  signIn: ({ user, accessToken, refreshToken }) => {
    tokenStorage.setTokens(accessToken, refreshToken)
    set({ user, isAuthenticated: true, permissions: user.permissions })
  },

  setUser: (user) => set({ user, permissions: user.permissions }),

  logout: () => {
    tokenStorage.clear()
    set({ user: null, isAuthenticated: false, permissions: [] })
  },

  hasPermission: (permission) => get().permissions.includes(permission)
}))
