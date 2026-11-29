import type { Movie } from '@/types/movie'
import { filterMovies, findSimilarMovies, sortMovies } from './movies'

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

describe('filterMovies', () => {
  it('returns nothing for an empty query', () => {
    expect(filterMovies(movies, '', 'title')).toEqual([])
    expect(filterMovies(movies, '   ', 'genre')).toEqual([])
  })

  it('matches titles case-insensitively', () => {
    expect(filterMovies(movies, 'INCEP', 'title')).toEqual([inception])
  })

  it('matches any genre', () => {
    expect(filterMovies(movies, 'thriller', 'genre')).toEqual([memento, tenet])
  })

  it('does not search genres when searching by title', () => {
    expect(filterMovies(movies, 'thriller', 'title')).toEqual([])
  })
})

describe('sortMovies', () => {
  it('sorts by rating, best first', () => {
    expect(sortMovies(movies, 'rating')).toEqual([inception, memento, tenet])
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

describe('findSimilarMovies', () => {
  it('returns other movies with the same main genre, best rating first', () => {
    const another = createMovie({ id: 4, title: 'Another', genres: ['Action'], rating: 9 })

    expect(findSimilarMovies([...movies, another], inception)).toEqual([another, tenet])
  })

  it('does not include the movie itself', () => {
    expect(findSimilarMovies(movies, inception)).not.toContain(inception)
  })

  it('returns nothing when no other movie shares the genre', () => {
    expect(findSimilarMovies(movies, memento)).toEqual([])
  })

  it('returns nothing for a movie without genres', () => {
    expect(findSimilarMovies(movies, createMovie({ id: 9, genres: [] }))).toEqual([])
  })
})
