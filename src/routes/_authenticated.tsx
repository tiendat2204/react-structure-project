import { createFileRoute, Outlet, redirect } from '@tanstack/react-router'
import { AppHeader } from '@/components/layout/app-header'
import { useAuthStore } from '@/stores/auth.store'

/**
 * Pathless layout: every file under routes/_authenticated/ is protected.
 * The guard runs in beforeLoad, before any child loader or component.
 */
export const Route = createFileRoute('/_authenticated')({
  beforeLoad: ({ location }) => {
    if (!useAuthStore.getState().isAuthenticated) {
      throw redirect({ to: '/login', search: { redirect: location.href } })
    }
  },
  component: AuthenticatedLayout
})

function AuthenticatedLayout() {
  return (
    <div className='min-h-screen'>
      <AppHeader />
      <main className='mx-auto max-w-5xl p-4'>
        <Outlet />
      </main>
    </div>
  )
}
