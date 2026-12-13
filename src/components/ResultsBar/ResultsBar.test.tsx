import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { ResultsBar } from './ResultsBar'

describe('ResultsBar', () => {
  it('shows the results count and the sort options', () => {
    render(<ResultsBar count={7} sortBy="rating" onSortChange={() => {}} />)

    expect(screen.getByText(/found/)).toHaveTextContent('7 movies found')
    expect(screen.getByRole('button', { name: 'Rating' })).toBeInTheDocument()
  })

  it('reports a change of the sort type', async () => {
    const user = userEvent.setup()
    const onSortChange = vi.fn()
    render(<ResultsBar count={7} sortBy="rating" onSortChange={onSortChange} />)

    await user.click(screen.getByRole('button', { name: 'Release Date' }))

    expect(onSortChange).toHaveBeenCalledWith('releaseDate')
  })
})
