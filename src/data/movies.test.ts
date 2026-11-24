import type { Movie } from '@/types/movie'
import moviesData from './movies.json'

const movies: Movie[] = moviesData

describe('movies data', () => {
  it('has unique ids', () => {
    expect(new Set(movies.map((movie) => movie.id)).size).toBe(movies.length)
  })

  it('has valid values for every movie', () => {
    for (const movie of movies) {
      expect(movie.title).not.toBe('')
      expect(movie.genres.length).toBeGreaterThan(0)
      expect(movie.runtime).toBeGreaterThan(0)
      expect(movie.rating).toBeGreaterThanOrEqual(0)
      expect(movie.rating).toBeLessThanOrEqual(10)
    }
  })
})
