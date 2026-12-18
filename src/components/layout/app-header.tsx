import { Link, useNavigate } from '@tanstack/react-router'
import { LogOut } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { env } from '@/config/env'
import { useAuthStore } from '@/stores/auth.store'
import { ThemeToggle } from './theme-toggle'

export function AppHeader() {
  const navigate = useNavigate()
  const user = useAuthStore((s) => s.user)
  const logout = useAuthStore((s) => s.logout)

  return (
    <header className='border-b'>
      <div className='mx-auto flex h-14 max-w-5xl items-center gap-6 px-4'>
        <Link to='/examples' className='font-semibold'>
          {env.appTitle}
        </Link>
        <nav className='flex gap-4 text-sm'>
          <Link
            to='/examples'
            className='text-muted-foreground hover:text-foreground'
            activeProps={{ className: 'text-foreground font-medium' }}
          >
            Examples
          </Link>
        </nav>
        <div className='ml-auto flex items-center gap-2'>
          {user && <span className='text-muted-foreground hidden text-sm sm:inline'>{user.email}</span>}
          <ThemeToggle />
          <Button
            variant='ghost'
            size='icon'
            aria-label='Sign out'
            onClick={() => {
              logout()
              void navigate({ to: '/login' })
            }}
          >
            <LogOut />
          </Button>
        </div>
      </div>
    </header>
  )
}
