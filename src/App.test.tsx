import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import { fetchMovieWithSimilar, searchMoviesByGenre, searchMoviesByTitle } from '@/api/tmdb'
import App from '@/App'
import movies from '@/data/movies.json'
import { renderWithProviders } from '@/test/renderWithProviders'

vi.mock('@/api/tmdb')

function getTitles() {
  return screen.getAllByRole('article').map((card) => within(card).getByRole('heading').textContent)
}

describe('App', () => {
  beforeEach(() => {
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
      movies.filter((movie) => movie.genres.some((genre) => genre.toLowerCase().includes(query))),
    )
  })

  it('renders the page layout with the search form', () => {
    renderWithProviders(<App />)

    expect(screen.getByRole('banner')).toContainElement(screen.getByRole('search'))
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('starts with an empty results state', () => {
    renderWithProviders(<App />)

    expect(screen.getByText(/found/)).toHaveTextContent('0 movies found')
    expect(screen.queryByRole('article')).not.toBeInTheDocument()
  })

  it('searches movies by title', async () => {
    const user = userEvent.setup()
    renderWithProviders(<App />)

    await user.type(screen.getByRole('searchbox'), 'inception{Enter}')

    expect(await screen.findByRole('article')).toBeInTheDocument()
    expect(screen.getByText(/found/)).toHaveTextContent('1 movie found')
    expect(getTitles()).toEqual(['Inception'])
  })

  it('searches movies by genre', async () => {
    const user = userEvent.setup()
    renderWithProviders(<App />)

    await user.click(screen.getByRole('button', { name: 'Genre' }))
    await user.type(screen.getByRole('searchbox'), 'animation{Enter}')

    expect(await screen.findByRole('article')).toBeInTheDocument()
    expect(getTitles()).toEqual(['Spirited Away'])
  })

  it('re-sorts the found movies when the sort type changes', async () => {
    const user = userEvent.setup()
    renderWithProviders(<App />)
    await user.click(screen.getByRole('button', { name: 'Genre' }))
    await user.type(screen.getByRole('searchbox'), 'drama{Enter}')

    await screen.findAllByRole('article')
    expect(getTitles()[0]).toBe('The Godfather')

    await user.click(screen.getByRole('button', { name: 'Release Date' }))

    expect(getTitles()[0]).toBe('Oppenheimer')
  })

  it('shows a loading message while searching', async () => {
    vi.mocked(searchMoviesByTitle).mockReturnValue(new Promise(() => {}))
    const user = userEvent.setup()
    renderWithProviders(<App />)

    await user.type(screen.getByRole('searchbox'), 'inception{Enter}')

    expect(screen.getByRole('status')).toHaveTextContent('Loading')
  })

  it('shows an error message when the search fails', async () => {
    vi.mocked(searchMoviesByTitle).mockRejectedValue(new Error('Network down'))
    const user = userEvent.setup()
    renderWithProviders(<App />)

    await user.type(screen.getByRole('searchbox'), 'inception{Enter}')

    expect(await screen.findByRole('alert')).toHaveTextContent('Could not load movies')
  })

  describe('movie details', () => {
    async function openInception() {
      const user = userEvent.setup()
      renderWithProviders(<App />)
      await user.click(screen.getByRole('button', { name: 'Genre' }))
      await user.type(screen.getByRole('searchbox'), 'action{Enter}')
      await user.click(await screen.findByRole('button', { name: 'Inception' }))
      await screen.findByRole('button', { name: 'The Matrix' })
      return user
    }

    it('opens the details of the clicked movie with similar movies below', async () => {
      await openInception()

      expect(screen.getByRole('heading', { level: 1, name: 'Inception' })).toBeInTheDocument()
      expect(screen.getByText(/More films by/)).toHaveTextContent('More films by Action genre')
      expect(getTitles()).toContain('The Matrix')
      expect(getTitles()).not.toContain('Inception')
    })

    it('shows an error when the details cannot be loaded', async () => {
      vi.mocked(fetchMovieWithSimilar).mockRejectedValue(new Error('Network down'))
      const user = userEvent.setup()
      renderWithProviders(<App />)
      await user.type(screen.getByRole('searchbox'), 'inception{Enter}')

      await user.click(await screen.findByRole('button', { name: 'Inception' }))

      expect(await screen.findByRole('alert')).toHaveTextContent('Could not load similar movies')
      expect(screen.getByRole('heading', { level: 1, name: 'Inception' })).toBeInTheDocument()
    })

    it('goes back to the search results', async () => {
      const user = await openInception()

      await user.click(screen.getByRole('button', { name: /Back to search/ }))

      expect(screen.getByRole('search')).toBeInTheDocument()
      expect(getTitles()).toContain('Inception')
      expect(getTitles()).toHaveLength(7)
    })

    it('opens another movie from the similar ones', async () => {
      const user = await openInception()

      await user.click(screen.getByRole('button', { name: 'The Matrix' }))

      expect(screen.getByRole('heading', { level: 1, name: 'The Matrix' })).toBeInTheDocument()
    })
  })
})
