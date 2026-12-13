import type { Movie } from '@/types/movie'
import type { SortBy } from '@/types/sort'

export function sortMovies(movies: Movie[], sortBy: SortBy): Movie[] {
  const compare =
    sortBy === 'rating'
      ? (a: Movie, b: Movie) => b.rating - a.rating
      : (a: Movie, b: Movie) => b.releaseYear - a.releaseYear

  return [...movies].sort(compare)
}
