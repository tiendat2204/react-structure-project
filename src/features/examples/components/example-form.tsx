import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { toApiError } from '@/lib/api-client'
import { useCreateExample } from '../hooks/use-examples'
import { createExampleSchema, EXAMPLE_STATUSES, type CreateExampleInput } from '../schemas/example.schema'

export function ExampleForm() {
  const createExample = useCreateExample()
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors }
  } = useForm<CreateExampleInput>({
    resolver: zodResolver(createExampleSchema),
    defaultValues: { name: '', status: 'draft' }
  })

  const onSubmit = handleSubmit((values) =>
    createExample.mutate(values, {
      onSuccess: (example) => {
        toast.success(`Created "${example.name}"`)
        reset()
      },
      onError: (error) => toast.error(toApiError(error).message)
    })
  )

  return (
    <form onSubmit={onSubmit} className='flex flex-col gap-3 sm:flex-row sm:items-end' noValidate>
      <div className='grid flex-1 gap-2'>
        <Label htmlFor='example-name'>Name</Label>
        <Input id='example-name' placeholder='New example' aria-invalid={!!errors.name} {...register('name')} />
        {errors.name && <p className='text-destructive text-sm'>{errors.name.message}</p>}
      </div>
      <div className='grid gap-2'>
        <Label htmlFor='example-status'>Status</Label>
        <select
          id='example-status'
          className='border-input dark:bg-input/30 h-9 rounded-md border bg-transparent px-3 text-sm'
          {...register('status')}
        >
          {EXAMPLE_STATUSES.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </div>
      <Button type='submit' disabled={createExample.isPending}>
        {createExample.isPending ? 'Adding...' : 'Add'}
      </Button>
    </form>
  )
}
