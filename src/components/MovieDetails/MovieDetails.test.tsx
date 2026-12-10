import { render, screen } from '@testing-library/react'
import userEvent from '@testing-library/user-event'
import type { Movie } from '@/types/movie'
import { MovieDetails } from './MovieDetails'

const movie: Movie = {
  id: 4,
  title: 'Insomnia',
  releaseYear: 2002,
  genres: ['Crime', 'Drama'],
  runtime: 118,
  overview: 'A detective cannot sleep.',
  rating: 7.2,
}

describe('MovieDetails', () => {
  it('shows all the details of the movie', () => {
    render(<MovieDetails movie={movie} onBack={() => {}} />)

    expect(screen.getByRole('heading', { level: 1, name: 'Insomnia' })).toBeInTheDocument()
    expect(screen.getByText('Crime & Drama Movies')).toBeInTheDocument()
    expect(screen.getByText('2002')).toBeInTheDocument()
    expect(screen.getByText('118 min')).toBeInTheDocument()
    expect(screen.getByText('★ 7.2')).toBeInTheDocument()
    expect(screen.getByText('A detective cannot sleep.')).toBeInTheDocument()
  })

  it('hides the runtime when it is unknown', () => {
    render(<MovieDetails movie={{ ...movie, runtime: 0 }} onBack={() => {}} />)

    expect(screen.queryByText(/min$/)).not.toBeInTheDocument()
  })

  it('calls onBack when the back button is clicked', async () => {
    const user = userEvent.setup()
    const onBack = vi.fn()
    render(<MovieDetails movie={movie} onBack={onBack} />)

    await user.click(screen.getByRole('button', { name: /Back to search/ }))

    expect(onBack).toHaveBeenCalledTimes(1)
  })
})
