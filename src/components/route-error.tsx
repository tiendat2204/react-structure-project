import type { ErrorComponentProps } from '@tanstack/react-router'
import { Button } from '@/components/ui/button'
import { toApiError } from '@/lib/api-client'

export function RouteError({ error, reset }: ErrorComponentProps) {
  return (
    <div role='alert' className='mx-auto grid max-w-md gap-3 p-8 text-center'>
      <h1 className='text-xl font-semibold'>Something went wrong</h1>
      <p className='text-muted-foreground text-sm'>{toApiError(error).message}</p>
      <Button variant='outline' onClick={reset}>
        Try again
      </Button>
    </div>
  )
}
