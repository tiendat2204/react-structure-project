import { useMutation } from '@tanstack/react-query'
import { useNavigate } from '@tanstack/react-router'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { toast } from 'sonner'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { toApiError } from '@/lib/api-client'
import { useAuthStore } from '@/stores/auth.store'
import { authService } from '../api/auth.service'
import { loginSchema, type LoginInput } from '../schemas/login.schema'

export function LoginForm({ redirectTo = '/examples' }: { redirectTo?: string }) {
  const navigate = useNavigate()
  const signIn = useAuthStore((s) => s.signIn)
  const {
    register,
    handleSubmit,
    formState: { errors }
  } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: 'demo@example.com', password: 'password' }
  })

  const login = useMutation({
    mutationFn: authService.login,
    onSuccess: async (result) => {
      signIn(result)
      toast.success(`Welcome, ${result.user.name}`)
      await navigate({ to: redirectTo })
    },
    onError: (error) => toast.error(toApiError(error).message)
  })

  return (
    <form onSubmit={handleSubmit((values) => login.mutate(values))} className='grid gap-4' noValidate>
      <div className='grid gap-2'>
        <Label htmlFor='email'>Email</Label>
        <Input id='email' type='email' autoComplete='email' aria-invalid={!!errors.email} {...register('email')} />
        {errors.email && <p className='text-destructive text-sm'>{errors.email.message}</p>}
      </div>
      <div className='grid gap-2'>
        <Label htmlFor='password'>Password</Label>
        <Input
          id='password'
          type='password'
          autoComplete='current-password'
          aria-invalid={!!errors.password}
          {...register('password')}
        />
        {errors.password && <p className='text-destructive text-sm'>{errors.password.message}</p>}
      </div>
      <Button type='submit' disabled={login.isPending}>
        {login.isPending ? 'Signing in...' : 'Sign in'}
      </Button>
    </form>
  )
}
