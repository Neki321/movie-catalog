import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { GenreList } from './GenreList'

describe('GenreList', () => {
  it('shows plain text when the genres are not selectable', () => {
    render(<GenreList genres={['Action', 'Drama']} />)

    expect(screen.getByText('Action & Drama')).toBeInTheDocument()
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('calls onSelect with the clicked genre', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(<GenreList genres={['Action', 'Drama']} onSelect={onSelect} />)

    await user.click(screen.getByRole('button', { name: 'Drama' }))

    expect(onSelect).toHaveBeenCalledWith('Drama')
  })
})
