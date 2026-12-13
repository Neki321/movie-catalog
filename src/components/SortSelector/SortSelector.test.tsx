import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SortSelector } from './SortSelector'

describe('SortSelector', () => {
  it('renders both options and marks the selected one as pressed', () => {
    render(<SortSelector value="rating" onChange={() => {}} />)

    expect(screen.getByRole('button', { name: 'Rating' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('button', { name: 'Release Date' })).toHaveAttribute(
      'aria-pressed',
      'false',
    )
  })

  it('calls onChange with the clicked option', async () => {
    const user = userEvent.setup()
    const onChange = vi.fn()
    render(<SortSelector value="rating" onChange={onChange} />)

    await user.click(screen.getByRole('button', { name: 'Release Date' }))

    expect(onChange).toHaveBeenCalledWith('releaseDate')
  })

  it('matches the snapshot', () => {
    const { asFragment } = render(<SortSelector value="rating" onChange={() => {}} />)

    expect(asFragment()).toMatchSnapshot()
  })
})
