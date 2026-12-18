import { RouterProvider } from '@tanstack/react-router'
import { setSessionExpiredHandler } from '@/lib/api-client'
import { AppProviders } from '@/providers/AppProviders'
import { router } from '@/providers/router'
import { useAuthStore } from '@/stores/auth.store'

// A refused token refresh ends the session: clear the store and go to /login, keeping where the user was.
setSessionExpiredHandler(() => {
  useAuthStore.getState().logout()
  void router.navigate({ to: '/login', search: { redirect: router.state.location.href } })
})

export function App() {
  return (
    <AppProviders>
      <RouterProvider router={router} />
    </AppProviders>
  )
}
