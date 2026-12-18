import { createFileRoute, redirect } from '@tanstack/react-router'
import { motion } from 'motion/react'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { LoginForm } from '@/features/auth/components/login-form'
import { useAuthStore } from '@/stores/auth.store'

interface LoginSearch {
  redirect?: string
}

export const Route = createFileRoute('/login')({
  validateSearch: (search: Record<string, unknown>): LoginSearch => ({
    // Only same-app paths: never bounce to another origin after sign-in.
    redirect: typeof search.redirect === 'string' && search.redirect.startsWith('/') ? search.redirect : undefined
  }),
  beforeLoad: ({ search }) => {
    if (useAuthStore.getState().isAuthenticated) throw redirect({ to: search.redirect ?? '/examples' })
  },
  component: LoginPage
})

function LoginPage() {
  const { redirect: redirectTo } = Route.useSearch()

  return (
    <main className='flex min-h-screen items-center justify-center p-4'>
      <motion.div
        className='w-full max-w-sm'
        initial={{ opacity: 0, y: 8 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.2 }}
      >
        <Card>
          <CardHeader>
            <CardTitle>
              <h1>Sign in</h1>
            </CardTitle>
            <CardDescription>Mock login: any email and a 6+ character password.</CardDescription>
          </CardHeader>
          <CardContent>
            <LoginForm redirectTo={redirectTo} />
          </CardContent>
        </Card>
      </motion.div>
    </main>
  )
}
