import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { SearchForm } from './SearchForm'

function setup(props: Partial<Parameters<typeof SearchForm>[0]> = {}) {
  const onSubmit = vi.fn()
  const onSearchByChange = vi.fn()
  render(
    <SearchForm
      searchBy="title"
      onSearchByChange={onSearchByChange}
      onSubmit={onSubmit}
      {...props}
    />,
  )
  return { onSubmit, onSearchByChange, user: userEvent.setup() }
}

describe('SearchForm', () => {
  it('renders the heading, input and submit button', () => {
    setup()

    expect(screen.getByRole('heading', { level: 1, name: 'Find your movie' })).toBeInTheDocument()
    expect(screen.getByRole('searchbox', { name: 'Search movies' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Search' })).toBeInTheDocument()
  })

  it('shows the initial query in the input', () => {
    setup({ initialQuery: 'Nolan' })

    expect(screen.getByRole('searchbox')).toHaveValue('Nolan')
  })

  it('submits the trimmed query when the button is clicked', async () => {
    const { user, onSubmit } = setup()

    await user.type(screen.getByRole('searchbox'), '  Batman  ')
    await user.click(screen.getByRole('button', { name: 'Search' }))

    expect(onSubmit).toHaveBeenCalledWith('Batman')
  })

  it('submits when Enter is pressed', async () => {
    const { user, onSubmit } = setup()

    await user.type(screen.getByRole('searchbox'), 'Tenet{Enter}')

    expect(onSubmit).toHaveBeenCalledWith('Tenet')
  })

  it('reports a change of the search type', async () => {
    const { user, onSearchByChange } = setup()

    await user.click(screen.getByRole('button', { name: 'Genre' }))

    expect(onSearchByChange).toHaveBeenCalledWith('genre')
  })
})
