import { createRouter } from '@tanstack/react-router'
import { NotFound } from '@/components/not-found'
import { RouteError } from '@/components/route-error'
import { queryClient } from '@/lib/query-client'
import { routeTree } from '@/routeTree.gen'

export const router = createRouter({
  routeTree,
  // Available in every route's beforeLoad/loader as `context.queryClient`.
  context: { queryClient },
  defaultPreload: 'intent',
  // Let React Query own caching; the router always asks it.
  defaultPreloadStaleTime: 0,
  scrollRestoration: true,
  defaultNotFoundComponent: NotFound,
  defaultErrorComponent: RouteError
})

declare module '@tanstack/react-router' {
  interface Register {
    router: typeof router
  }
}
