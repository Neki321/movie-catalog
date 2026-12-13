import type { Movie } from '@/types/movie'
import { sortMovies } from './movies'

function createMovie(overrides: Partial<Movie>): Movie {
  return {
    id: 1,
    title: 'Title',
    releaseYear: 2000,
    genres: ['Drama'],
    runtime: 100,
    overview: '',
    rating: 5,
    ...overrides,
  }
}

const inception = createMovie({
  id: 1,
  title: 'Inception',
  releaseYear: 2010,
  genres: ['Action', 'Sci-Fi'],
  rating: 8.8,
})
const memento = createMovie({
  id: 2,
  title: 'Memento',
  releaseYear: 2000,
  genres: ['Mystery', 'Thriller'],
  rating: 8.4,
})
const tenet = createMovie({
  id: 3,
  title: 'Tenet',
  releaseYear: 2020,
  genres: ['Action', 'Thriller'],
  rating: 7.3,
})
const movies = [inception, memento, tenet]

describe('sortMovies', () => {
  it('sorts by rating, best first', () => {
    expect(sortMovies(movies, 'rating')).toEqual([inception, memento, tenet])
  })

  it('puts a high rating with only a few votes below a well-known movie', () => {
    const obscure = createMovie({ id: 4, rating: 8.1, voteCount: 8 })
    const popular = createMovie({ id: 5, rating: 7.7, voteCount: 23700 })

    expect(sortMovies([obscure, popular], 'rating')).toEqual([popular, obscure])
  })

  it('sorts by release date, newest first', () => {
    expect(sortMovies(movies, 'releaseDate')).toEqual([tenet, inception, memento])
  })

  it('does not mutate the original array', () => {
    const original = [...movies]

    sortMovies(movies, 'releaseDate')

    expect(movies).toEqual(original)
  })
})
