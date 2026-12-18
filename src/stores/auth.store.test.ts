import { useAuthStore } from './auth.store'
import { tokenStorage } from '@/lib/token-storage'

const user = { id: '1', name: 'Demo User', email: 'demo@example.com', permissions: ['examples.read'] }

describe('auth store', () => {
  beforeEach(() => useAuthStore.getState().logout())

  it('signs in, stores the token and reads permissions', () => {
    useAuthStore.getState().signIn({ user, accessToken: 'test-access' })

    expect(useAuthStore.getState().isAuthenticated).toBe(true)
    expect(tokenStorage.getAccessToken()).toBe('test-access')
    expect(useAuthStore.getState().hasPermission('examples.read')).toBe(true)
    expect(useAuthStore.getState().hasPermission('examples.delete')).toBe(false)
  })

  it('logs out and clears the token', () => {
    useAuthStore.getState().signIn({ user, accessToken: 'test-access' })
    useAuthStore.getState().logout()

    expect(useAuthStore.getState().isAuthenticated).toBe(false)
    expect(tokenStorage.getAccessToken()).toBeUndefined()
  })
})
