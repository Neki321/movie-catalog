import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SearchByToggle } from './SearchByToggle'

describe('SearchByToggle', () => {
  it('renders both options and marks the selected one as pressed', () => {
    render(<SearchByToggle value="genre" onChange={() => {}} />)

    expect(screen.getByRole('button', { name: 'Genre' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: 'Title' })).toHaveAttribute('aria-pressed', 'false')
  })

  it('calls onChange with the clicked option', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<SearchByToggle value="title" onChange={onChange} />)

    await user.click(screen.getByRole('button', { name: 'Genre' }))

    expect(onChange).toHaveBeenCalledWith('genre')
  })
})
