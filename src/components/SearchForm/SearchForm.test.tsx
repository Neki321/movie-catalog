import { render, screen, waitFor } from '@testing-library/react'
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

  it('searches by itself after the user stops typing', async () => {
    const onLiveSearch = vi.fn()
    const { user, onSubmit } = setup({ onLiveSearch })

    await user.type(screen.getByRole('searchbox'), 'Batman ')

    await waitFor(() => expect(onLiveSearch).toHaveBeenCalledWith('Batman'))
    expect(onLiveSearch).toHaveBeenCalledTimes(1)
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('waits for a pause after the field is cleared', async () => {
    const user = userEvent.setup()
    const onLiveSearch = vi.fn()
    const form = (initialQuery: string) => (
      <SearchForm
        initialQuery={initialQuery}
        searchBy="title"
        onSearchByChange={() => {}}
        onSubmit={() => {}}
        onLiveSearch={onLiveSearch}
      />
    )
    const { rerender } = render(form(''))
    await user.type(screen.getByRole('searchbox'), 'dark')
    rerender(form('dark'))

    await user.clear(screen.getByRole('searchbox'))

    expect(onLiveSearch).not.toHaveBeenCalled()
    await waitFor(() => expect(onLiveSearch).toHaveBeenCalledWith(''))
  })

  it('does not search for dots that would break the address', async () => {
    const onLiveSearch = vi.fn()
    const { user, onSubmit } = setup({ onLiveSearch })

    await user.type(screen.getByRole('searchbox'), '..{Enter}')
    await new Promise((resolve) => setTimeout(resolve, 700))

    expect(onSubmit).not.toHaveBeenCalled()
    expect(onLiveSearch).not.toHaveBeenCalled()
  })

  it('reports a change of the search type', async () => {
    const { user, onSearchByChange } = setup()

    await user.click(screen.getByRole('button', { name: 'Genre' }))

    expect(onSearchByChange).toHaveBeenCalledWith('genre')
  })
})
