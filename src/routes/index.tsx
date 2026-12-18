import { createFileRoute, redirect } from '@tanstack/react-router'
import { useAuthStore } from '@/stores/auth.store'

// `/` has no page of its own: send the user where they belong.
export const Route = createFileRoute('/')({
  beforeLoad: () => {
    throw redirect({ to: useAuthStore.getState().isAuthenticated ? '/examples' : '/login' })
  }
})
