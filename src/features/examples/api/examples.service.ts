import { env } from '@/config/env'
import { API_ENDPOINTS } from '@/constants'
import { apiClient } from '@/lib/api-client'
import type { Paginated } from '@/types'
import { sleep } from '@/utils/sleep'
import type { CreateExampleInput } from '../schemas/example.schema'
import type { Example, ExampleListParams } from '../types/example.types'

// In-memory data for VITE_USE_MOCKS=true. Delete once your backend is ready.
const mockDb: Example[] = Array.from({ length: 23 }, (_, i) => ({
  id: String(i + 1),
  name: `Example ${i + 1}`,
  status: (['active', 'draft', 'archived'] as const)[i % 3],
  createdAt: new Date(Date.UTC(2026, 0, i + 1)).toISOString()
}))

async function mockList({ page, pageSize, search }: ExampleListParams): Promise<Paginated<Example>> {
  await sleep(250)
  const filtered = search ? mockDb.filter((e) => e.name.toLowerCase().includes(search.toLowerCase())) : mockDb
  const start = (page - 1) * pageSize

  return { items: filtered.slice(start, start + pageSize), total: filtered.length, page, pageSize }
}

async function mockCreate(input: CreateExampleInput): Promise<Example> {
  await sleep(250)
  const example: Example = { id: String(mockDb.length + 1), createdAt: new Date().toISOString(), ...input }

  mockDb.unshift(example)
  return example
}

export const examplesService = {
  async list(params: ExampleListParams): Promise<Paginated<Example>> {
    if (env.useMocks) return mockList(params)
    const { data } = await apiClient.get<Paginated<Example>>(API_ENDPOINTS.EXAMPLES.LIST, { params })

    return data
  },

  async create(input: CreateExampleInput): Promise<Example> {
    if (env.useMocks) return mockCreate(input)
    const { data } = await apiClient.post<Example>(API_ENDPOINTS.EXAMPLES.LIST, input)

    return data
  }
}
