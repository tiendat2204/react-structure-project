import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ExamplesTable } from './examples-table'

const rows = [
  { id: '1', name: 'Alpha', status: 'active' as const, createdAt: '2026-01-01T00:00:00.000Z' },
  { id: '2', name: 'Beta', status: 'draft' as const, createdAt: '2026-01-02T00:00:00.000Z' }
]

describe('ExamplesTable', () => {
  it('renders rows and pages forward', async () => {
    const onPageChange = vi.fn()

    render(
      <ExamplesTable data={rows} total={12} page={1} pageSize={10} isLoading={false} onPageChange={onPageChange} />
    )

    expect(screen.getByText('Alpha')).toBeInTheDocument()
    expect(screen.getByText('Page 1 of 2 (12 items)')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Previous' })).toBeDisabled()

    await userEvent.click(screen.getByRole('button', { name: 'Next' }))
    expect(onPageChange).toHaveBeenCalledWith(2)
  })

  it('shows an empty state', () => {
    render(<ExamplesTable data={[]} total={0} page={1} pageSize={10} isLoading={false} onPageChange={() => {}} />)
    expect(screen.getByText('No results.')).toBeInTheDocument()
  })
})
