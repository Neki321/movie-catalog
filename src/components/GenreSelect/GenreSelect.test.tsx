import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { GenreSelect } from './GenreSelect'

const genres = ['Action', 'Drama']

describe('GenreSelect', () => {
  it('shows No genre when the value is not a genre', () => {
    render(<GenreSelect genres={genres} value="dra" onSelect={() => {}} />)

    expect(screen.getByRole('combobox', { name: 'Genre list' })).toHaveValue('')
  })

  it('shows the current genre regardless of the letter case', () => {
    render(<GenreSelect genres={genres} value="drama" onSelect={() => {}} />)

    expect(screen.getByRole('combobox')).toHaveValue('Drama')
  })

  it('lets the user clear the chosen genre', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(<GenreSelect genres={genres} value="Drama" onSelect={onSelect} />)

    await user.selectOptions(screen.getByRole('combobox'), 'No genre')

    expect(onSelect).toHaveBeenCalledWith('')
  })

  it('calls onSelect with the chosen genre', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(<GenreSelect genres={genres} value="" onSelect={onSelect} />)

    await user.selectOptions(screen.getByRole('combobox'), 'Action')

    expect(onSelect).toHaveBeenCalledWith('Action')
  })
})
