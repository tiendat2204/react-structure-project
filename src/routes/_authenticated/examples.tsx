import { useEffect, useState } from 'react'
import { createFileRoute } from '@tanstack/react-router'
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { DEFAULT_PAGE_SIZE } from '@/constants'
import { ExampleForm } from '@/features/examples/components/example-form'
import { ExamplesTable } from '@/features/examples/components/examples-table'
import { examplesListOptions, useExamples } from '@/features/examples/hooks/use-examples'
import { useDebouncedValue } from '@/hooks/use-debounced-value'

interface ExamplesSearch {
  page?: number
  search?: string
}

export const Route = createFileRoute('/_authenticated/examples')({
  // Page and search live in the URL, so a reload or a shared link shows the same list.
  validateSearch: (search: Record<string, unknown>): ExamplesSearch => ({
    page: Number(search.page) > 1 ? Math.floor(Number(search.page)) : undefined,
    search: typeof search.search === 'string' && search.search ? search.search : undefined
  }),
  loaderDeps: ({ search }) => ({ page: search.page ?? 1, search: search.search }),
  // Warm the cache on navigation/hover; the component reads the same query.
  loader: ({ context, deps }) =>
    context.queryClient.ensureQueryData(examplesListOptions({ ...deps, pageSize: DEFAULT_PAGE_SIZE })),
  component: ExamplesPage
})

function ExamplesPage() {
  const { page = 1, search } = Route.useSearch()
  const navigate = Route.useNavigate()
  const [term, setTerm] = useState(search ?? '')
  const debouncedTerm = useDebouncedValue(term)
  const { data, isPending } = useExamples({ page, pageSize: DEFAULT_PAGE_SIZE, search })

  useEffect(() => {
    if ((debouncedTerm || undefined) !== search) {
      void navigate({ search: { search: debouncedTerm || undefined }, replace: true })
    }
  }, [debouncedTerm, search, navigate])

  return (
    <div className='grid gap-6'>
      <div>
        <h1 className='text-2xl font-semibold'>Examples</h1>
        <p className='text-muted-foreground text-sm'>Query hook + service + TanStack Table + react-hook-form/zod.</p>
      </div>

      <Card>
        <CardHeader>
          <CardTitle>
            <h2>Add an example</h2>
          </CardTitle>
          <CardDescription>Validated with zod, saved through a mutation that invalidates the list.</CardDescription>
        </CardHeader>
        <CardContent>
          <ExampleForm />
        </CardContent>
      </Card>

      <div className='grid gap-3'>
        <Input
          aria-label='Search examples'
          placeholder='Search...'
          value={term}
          onChange={(e) => setTerm(e.target.value)}
          className='max-w-xs'
        />
        <ExamplesTable
          data={data?.items ?? []}
          total={data?.total ?? 0}
          page={page}
          pageSize={DEFAULT_PAGE_SIZE}
          isLoading={isPending}
          onPageChange={(next) => {
            void navigate({ search: (prev) => ({ ...prev, page: next }) })
          }}
        />
      </div>
    </div>
  )
}
