import { render, screen } from '@testing-library/react'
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
})
