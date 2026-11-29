import { screen, within } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '@/App'
import { renderWithProviders } from '@/test/renderWithProviders'

function getTitles() {
  return screen.getAllByRole('article').map((card) => within(card).getByRole('heading').textContent)
}

describe('App', () => {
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

    expect(screen.getByText(/found/)).toHaveTextContent('1 movie found')
    expect(getTitles()).toEqual(['Inception'])
  })

  it('searches movies by genre', async () => {
    const user = userEvent.setup()
    renderWithProviders(<App />)

    await user.click(screen.getByRole('button', { name: 'Genre' }))
    await user.type(screen.getByRole('searchbox'), 'animation{Enter}')

    expect(getTitles()).toEqual(['Spirited Away'])
  })

  it('re-sorts the found movies when the sort type changes', async () => {
    const user = userEvent.setup()
    renderWithProviders(<App />)
    await user.click(screen.getByRole('button', { name: 'Genre' }))
    await user.type(screen.getByRole('searchbox'), 'drama{Enter}')

    expect(getTitles()[0]).toBe('The Godfather')

    await user.click(screen.getByRole('button', { name: 'Release Date' }))

    expect(getTitles()[0]).toBe('Oppenheimer')
  })

  describe('movie details', () => {
    async function openInception() {
      const user = userEvent.setup()
      renderWithProviders(<App />)
      await user.type(screen.getByRole('searchbox'), 'inception{Enter}')
      await user.click(screen.getByRole('button', { name: 'Inception' }))
      return user
    }

    it('opens the details of the clicked movie with similar movies below', async () => {
      await openInception()

      expect(screen.getByRole('heading', { level: 1, name: 'Inception' })).toBeInTheDocument()
      expect(screen.getByText(/More films by/)).toHaveTextContent('More films by Action genre')
      expect(getTitles()).toContain('The Matrix')
      expect(getTitles()).not.toContain('Inception')
    })

    it('goes back to the search results', async () => {
      const user = await openInception()

      await user.click(screen.getByRole('button', { name: /Back to search/ }))

      expect(screen.getByRole('search')).toBeInTheDocument()
      expect(getTitles()).toEqual(['Inception'])
    })

    it('opens another movie from the similar ones', async () => {
      const user = await openInception()

      await user.click(screen.getByRole('button', { name: 'The Matrix' }))

      expect(screen.getByRole('heading', { level: 1, name: 'The Matrix' })).toBeInTheDocument()
    })
  })
})
