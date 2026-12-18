import { keepPreviousData, queryOptions, useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import { examplesService } from '../api/examples.service'
import type { ExampleListParams } from '../types/example.types'

/** Query keys in one place, so invalidation never misses a list. */
export const exampleKeys = {
  all: ['examples'] as const,
  list: (params: ExampleListParams) => [...exampleKeys.all, 'list', params] as const
}

export const examplesListOptions = (params: ExampleListParams) =>
  queryOptions({
    queryKey: exampleKeys.list(params),
    queryFn: () => examplesService.list(params),
    placeholderData: keepPreviousData
  })

export function useExamples(params: ExampleListParams) {
  return useQuery(examplesListOptions(params))
}

export function useCreateExample() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: examplesService.create,
    onSuccess: () => queryClient.invalidateQueries({ queryKey: exampleKeys.all })
  })
}
