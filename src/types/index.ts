/** A paginated list as the API returns it. Adjust to your backend's shape. */
export interface Paginated<T> {
  items: T[]
  total: number
  page: number
  pageSize: number
}

/** RFC 9457 problem details, the error body most APIs send. */
export interface ProblemDetails {
  status: number
  title: string
  detail?: string
  code?: string
  errors?: Record<string, string[]>
}
