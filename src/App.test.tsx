import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { MemoryRouter } from 'react-router'
import {
  fetchGenreNames,
  fetchMovieWithSimilar,
  searchMoviesByGenre,
  searchMoviesByTitle,
} from '@/api/tmdb'
import App from '@/App'
import movies from '@/data/movies.json'
import { renderWithProviders } from '@/test/renderWithProviders'

vi.mock('@/api/tmdb')

function renderApp(path = '/') {
  return renderWithProviders(
    <MemoryRouter initialEntries={[path]}>
      <App />
    </MemoryRouter>,
  )
}

function getTitles() {
  return screen.getAllByRole('article').map((card) => within(card).getByRole('heading').textContent)
}

describe('App', () => {
  beforeEach(() => {
    vi.mocked(fetchGenreNames).mockResolvedValue(['Action', 'Animation', 'Drama'])
    vi.mocked(fetchMovieWithSimilar).mockImplementation(async (id) => {
      const movie = movies.find((item) => item.id === id)!
      const similar = movies.filter(
        (item) => item.id !== id && item.genres.includes(movie.genres[0]),
      )
      return { movie, similar }
    })
    vi.mocked(searchMoviesByTitle).mockImplementation(async (query) =>
      movies.filter((movie) => movie.title.toLowerCase().includes(query)),
    )
    vi.mocked(searchMoviesByGenre).mockImplementation(async (query) =>
      movies.filter((movie) =>
        movie.genres.some((genre) => genre.toLowerCase().includes(query.toLowerCase())),
      ),
    )
  })

  it('renders the page layout with the search form', () => {
    renderApp()

    expect(screen.getByRole('banner')).toContainElement(screen.getByRole('search'))
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('starts with an empty results state', () => {
    renderApp()

    expect(screen.getByText(/found/)).toHaveTextContent('0 movies found')
    expect(screen.queryByRole('article')).not.toBeInTheDocument()
  })

  it('searches movies by title', async () => {
    const user = userEvent.setup()
    renderApp()

    await user.type(screen.getByRole('searchbox'), 'inception{Enter}')

    expect(await screen.findByRole('article')).toBeInTheDocument()
    expect(screen.getByText(/found/)).toHaveTextContent('1 movie found')
    expect(getTitles()).toEqual(['Inception'])
  })

  it('scrolls to the top when a film page is opened', () => {
    renderApp('/film/7')

    expect(window.scrollTo).toHaveBeenCalledWith(0, 0)
  })

  it('searches while the user types and keeps the focus in the field', async () => {
    const user = userEvent.setup()
    renderApp()

    await user.type(screen.getByRole('searchbox'), 'inception')

    expect(await screen.findByRole('article')).toBeInTheDocument()
    expect(screen.getByRole('searchbox')).toHaveFocus()
    expect(searchMoviesByTitle).toHaveBeenLastCalledWith('inception')
  })

  it('names the browser tab after the opened film', async () => {
    renderApp('/film/7')

    await screen.findByRole('heading', { level: 1, name: 'Inception' })

    expect(document.title).toBe('Inception | Movie Catalog')
  })

  it('names the browser tab for a wrong film address', () => {
    renderApp('/film/abc')

    expect(document.title).toBe('Page not found | Movie Catalog')
  })

  it('shows the 404 page for an unknown address', () => {
    renderApp('/no/such/page')

    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument()
    expect(screen.queryByRole('search')).not.toBeInTheDocument()
  })

  it('shows the 404 page for a film id that is not a number', () => {
    renderApp('/film/abc')

    expect(screen.getByRole('heading', { name: 'Page not found' })).toBeInTheDocument()
    expect(fetchMovieWithSimilar).not.toHaveBeenCalledWith(NaN)
  })

  it('opens a film straight from its address', async () => {
    renderApp('/film/7')

    expect(await screen.findByRole('heading', { level: 1, name: 'Inception' })).toBeInTheDocument()
  })

  it('runs the search from the address', async () => {
    renderApp('/search/dark%20knight')

    expect(await screen.findAllByRole('article')).toHaveLength(2)
    expect(screen.getByRole('searchbox')).toHaveValue('dark knight')
    expect(searchMoviesByTitle).toHaveBeenCalledWith('dark knight')
  })

  it('searches by genre when the address says so', async () => {
    renderApp('/search/animation?by=genre')

    expect(await screen.findByRole('article')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Genre' })).toHaveAttribute('aria-pressed', 'true')
    expect(searchMoviesByTitle).not.toHaveBeenCalled()
  })

  it('does not search again when only the search type or sorting changes', async () => {
    const user = userEvent.setup()
    renderApp('/search/inception')
    await screen.findByRole('article')
    vi.mocked(searchMoviesByTitle).mockClear()

    await user.click(screen.getByRole('button', { name: 'Genre' }))
    await user.click(screen.getByRole('button', { name: 'Release Date' }))

    expect(searchMoviesByTitle).not.toHaveBeenCalled()
    expect(searchMoviesByGenre).not.toHaveBeenCalled()
  })

  it('searches movies by genre', async () => {
    const user = userEvent.setup()
    renderApp()

    await user.click(screen.getByRole('button', { name: 'Genre' }))
    await user.type(screen.getByRole('searchbox'), 'animation{Enter}')

    expect(await screen.findByRole('article')).toBeInTheDocument()
    expect(getTitles()).toEqual(['Spirited Away'])
  })

  it('re-sorts the found movies when the sort type changes', async () => {
    const user = userEvent.setup()
    renderApp()
    await user.click(screen.getByRole('button', { name: 'Genre' }))
    await user.type(screen.getByRole('searchbox'), 'drama{Enter}')

    await screen.findAllByRole('article')
    expect(getTitles()[0]).toBe('The Godfather')

    await user.click(screen.getByRole('button', { name: 'Release Date' }))

    await screen.findAllByRole('article')
    expect(getTitles()[0]).toBe('Oppenheimer')
  })

  it('searches by a genre chosen from the list', async () => {
    const user = userEvent.setup()
    renderApp()
    await user.click(screen.getByRole('button', { name: 'Genre' }))

    await user.selectOptions(await screen.findByRole('combobox'), 'Animation')

    expect(await screen.findByRole('article')).toBeInTheDocument()
    expect(getTitles()).toEqual(['Spirited Away'])
    expect(screen.getByRole('searchbox')).toHaveValue('Animation')
  })

  it('searches by a genre clicked on a movie card', async () => {
    const user = userEvent.setup()
    renderApp('/search/spirited')
    await screen.findByRole('article')

    await user.click(screen.getByRole('button', { name: 'Animation' }))

    expect(screen.getByRole('button', { name: 'Genre' })).toHaveAttribute('aria-pressed', 'true')
    expect(screen.getByRole('searchbox')).toHaveValue('Animation')
    expect(searchMoviesByGenre).toHaveBeenCalledWith('Animation', 'rating')
  })

  it('searches by a genre clicked on the film page', async () => {
    const user = userEvent.setup()
    renderApp('/film/7')
    const details = (await screen.findByRole('heading', { level: 1 })).closest('section')!

    await user.click(within(details).getByRole('button', { name: 'Action' }))

    expect(screen.getByRole('searchbox')).toHaveValue('Action')
    expect(searchMoviesByGenre).toHaveBeenCalledWith('Action', 'rating')
  })

  it('shows a loading message while searching', async () => {
    vi.mocked(searchMoviesByTitle).mockReturnValue(new Promise(() => {}))
    const user = userEvent.setup()
    renderApp()

    await user.type(screen.getByRole('searchbox'), 'inception{Enter}')

    expect(screen.getByRole('status')).toHaveTextContent('Loading')
  })

  it('shows an error message when the search fails', async () => {
    vi.mocked(searchMoviesByTitle).mockRejectedValue(new Error('Network down'))
    const user = userEvent.setup()
    renderApp()

    await user.type(screen.getByRole('searchbox'), 'inception{Enter}')

    expect(await screen.findByRole('alert')).toHaveTextContent('Could not load movies')
  })

  describe('movie details', () => {
    async function openInception() {
      const user = userEvent.setup()
      renderApp()
      await user.click(screen.getByRole('button', { name: 'Genre' }))
      await user.type(screen.getByRole('searchbox'), 'action{Enter}')
      await user.click(await screen.findByRole('button', { name: 'Inception' }))
      await screen.findByRole('button', { name: 'The Matrix' })
      return user
    }

    it('opens the details of the clicked movie with similar movies below', async () => {
      await openInception()

      expect(screen.getByRole('heading', { level: 1, name: 'Inception' })).toBeInTheDocument()
      expect(screen.getByText(/Films similar to/)).toHaveTextContent('Films similar to Inception')
      expect(getTitles()).toContain('The Matrix')
      expect(getTitles()).not.toContain('Inception')
    })

    it('shows an error when the movie cannot be loaded', async () => {
      vi.mocked(fetchMovieWithSimilar).mockRejectedValue(new Error('Network down'))
      renderApp('/film/7')

      expect(await screen.findByRole('alert')).toHaveTextContent('Could not load the movie')
    })

    it('goes back to the search results', async () => {
      const user = await openInception()

      await user.click(screen.getByRole('button', { name: /Back to search/ }))

      await screen.findByRole('button', { name: 'Batman Begins' })
      expect(screen.getByRole('search')).toBeInTheDocument()
      expect(getTitles()).toContain('Inception')
      expect(getTitles()).toHaveLength(7)
    })

    it('opens another movie from the similar ones', async () => {
      const user = await openInception()

      await user.click(screen.getByRole('button', { name: 'The Matrix' }))

      expect(
        await screen.findByRole('heading', { level: 1, name: 'The Matrix' }),
      ).toBeInTheDocument()
    })
  })
})
