import type { Movie } from '@/types/movie'
import type { SortBy } from '@/types/sort'

const MIN_VOTES = 1000
const AVERAGE_RATING = 6.5

function weightedRating({ rating, voteCount }: Movie): number {
  if (voteCount === undefined) return rating

  return (voteCount * rating + MIN_VOTES * AVERAGE_RATING) / (voteCount + MIN_VOTES)
}

export function sortMovies(movies: Movie[], sortBy: SortBy): Movie[] {
  const compare =
    sortBy === 'rating'
      ? (a: Movie, b: Movie) => weightedRating(b) - weightedRating(a)
      : (a: Movie, b: Movie) => b.releaseYear - a.releaseYear

  return [...movies].sort(compare)
}
