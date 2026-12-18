export type ExampleStatus = 'active' | 'draft' | 'archived'

export interface Example {
  id: string
  name: string
  status: ExampleStatus
  createdAt: string
}

export interface ExampleListParams {
  page: number
  pageSize: number
  search?: string
}
