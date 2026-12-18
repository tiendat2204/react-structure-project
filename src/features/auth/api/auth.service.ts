import { env } from '@/config/env'
import { API_ENDPOINTS } from '@/constants'
import { apiClient } from '@/lib/api-client'
import { sleep } from '@/utils/sleep'
import type { LoginInput } from '../schemas/login.schema'
import type { LoginResponse } from '../types/auth.types'

/** Mock login: any email with any 6+ character password signs in. Replace with your backend. */
async function mockLogin({ email }: LoginInput): Promise<LoginResponse> {
  await sleep(400)
  return {
    user: { id: 'u_1', name: email.split('@')[0], email, permissions: ['examples.read', 'examples.write'] },
    accessToken: `mock-access-${Date.now()}`,
    refreshToken: `mock-refresh-${Date.now()}`
  }
}

export const authService = {
  async login(input: LoginInput): Promise<LoginResponse> {
    if (env.useMocks) return mockLogin(input)
    const { data } = await apiClient.post<LoginResponse>(API_ENDPOINTS.AUTH.LOGIN, input)

    return data
  }
}
