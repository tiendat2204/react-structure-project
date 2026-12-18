import { AxiosError, AxiosHeaders } from 'axios'
import { isTransientError } from './query-client'

function axiosErrorWithStatus(status: number) {
  return new AxiosError('failed', undefined, undefined, undefined, {
    status,
    statusText: '',
    data: null,
    headers: {},
    config: { headers: new AxiosHeaders() }
  })
}

describe('isTransientError', () => {
  it('retries server errors and rate limits', () => {
    expect(isTransientError(axiosErrorWithStatus(503))).toBe(true)
    expect(isTransientError(axiosErrorWithStatus(429))).toBe(true)
  })

  it('does not retry client errors', () => {
    expect(isTransientError(axiosErrorWithStatus(404))).toBe(false)
    expect(isTransientError(axiosErrorWithStatus(403))).toBe(false)
  })
})
