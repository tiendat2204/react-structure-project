import { z } from 'zod'

export const EXAMPLE_STATUSES = ['active', 'draft', 'archived'] as const

export const createExampleSchema = z.object({
  name: z.string().trim().min(2, 'At least 2 characters').max(60, 'At most 60 characters'),
  status: z.enum(EXAMPLE_STATUSES)
})

export type CreateExampleInput = z.infer<typeof createExampleSchema>
