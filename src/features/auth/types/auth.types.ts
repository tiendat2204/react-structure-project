export interface User {
  id: string
  name: string
  email: string
  permissions: string[]
}

export interface LoginResponse {
  user: User
  accessToken: string
  refreshToken?: string
}
