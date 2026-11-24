import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import App from '@/App'
import moviesData from '@/data/movies.json'

describe('App', () => {
  it('renders the page layout with the search form', () => {
    render(<App />)

    expect(screen.getByRole('banner')).toContainElement(screen.getByRole('search'))
    expect(screen.getByRole('main')).toBeInTheDocument()
    expect(screen.getByRole('contentinfo')).toBeInTheDocument()
  })

  it('shows the movies and their count', () => {
    render(<App />)

    expect(screen.getByText(/found/)).toHaveTextContent(`${moviesData.length} movies found`)
    expect(screen.getAllByRole('article')).toHaveLength(moviesData.length)
  })

  it('shows what is being searched after submitting the form', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: 'Genre' }))
    await user.type(screen.getByRole('searchbox'), 'drama{Enter}')

    expect(screen.getByRole('main')).toHaveTextContent('Searching for "drama" by genre')
  })

  it('switches the sort type', async () => {
    const user = userEvent.setup()
    render(<App />)

    await user.click(screen.getByRole('button', { name: 'Release Date' }))

    expect(screen.getByRole('button', { name: 'Release Date' })).toHaveAttribute(
      'aria-pressed',
      'true',
    )
    expect(screen.getByRole('button', { name: 'Rating' })).toHaveAttribute('aria-pressed', 'false')
  })
})
