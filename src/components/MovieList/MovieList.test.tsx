import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { Movie } from '@/types/movie'
import { MovieList } from './MovieList'

function createMovie(id: number, title: string): Movie {
  return {
    id,
    title,
    releaseYear: 2000 + id,
    genres: ['Drama'],
    runtime: 100,
    overview: '',
    rating: 7,
  }
}

describe('MovieList', () => {
  it('renders a card for every movie', () => {
    render(<MovieList movies={[createMovie(1, 'First'), createMovie(2, 'Second')]} />)

    expect(screen.getAllByRole('article')).toHaveLength(2)
    expect(screen.getByRole('heading', { name: 'Second' })).toBeInTheDocument()
  })

  it('renders nothing when there are no movies', () => {
    render(<MovieList movies={[]} />)

    expect(screen.queryByRole('article')).not.toBeInTheDocument()
  })

  it('reports the id of the selected movie', async () => {
    const user = userEvent.setup()
    const onSelect = vi.fn()
    render(
      <MovieList
        movies={[createMovie(1, 'First'), createMovie(2, 'Second')]}
        onSelect={onSelect}
      />,
    )

    await user.click(screen.getByRole('button', { name: 'Second' }))

    expect(onSelect).toHaveBeenCalledWith(2)
  })
})
