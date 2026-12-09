import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { Movie } from '@/types/movie'
import { MovieCard } from './MovieCard'

const movie: Movie = {
  id: 7,
  title: 'Inception',
  releaseYear: 2010,
  genres: ['Action', 'Adventure'],
  runtime: 148,
  overview: 'A thief who steals secrets from dreams.',
  rating: 8.8,
}

describe('MovieCard', () => {
  it('shows the title, release year and genres', () => {
    render(<MovieCard movie={movie} />)

    expect(screen.getByRole('heading', { name: 'Inception' })).toBeInTheDocument()
    expect(screen.getByText('2010')).toBeInTheDocument()
    expect(screen.getByText('Action & Adventure')).toBeInTheDocument()
  })

  it('shows the poster', () => {
    render(<MovieCard movie={{ ...movie, posterUrl: '/posters/inception.jpg' }} />)

    expect(screen.getByRole('img', { name: 'Inception' })).toBeInTheDocument()
  })

  it('has no button when it is not selectable', () => {
    render(<MovieCard movie={movie} />)

    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('calls onSelect with the movie id when the title is clicked', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(<MovieCard movie={movie} onSelect={onSelect} />)

    await user.click(screen.getByRole('button', { name: 'Inception' }))

    expect(onSelect).toHaveBeenCalledWith(7)
  })

  it('matches the snapshot', () => {
    const { asFragment } = render(<MovieCard movie={movie} onSelect={() => {}} />)

    expect(asFragment()).toMatchSnapshot()
  })
})
