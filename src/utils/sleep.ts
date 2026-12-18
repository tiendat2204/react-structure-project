/** Resolves after `ms` milliseconds. Used by mock services to simulate latency. */
export const sleep = (ms: number) => new Promise<void>((resolve) => setTimeout(resolve, ms))
