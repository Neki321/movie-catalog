import type { Movie } from '@/types/movie'
import type { SearchBy } from '@/types/search'
import type { SortBy } from '@/types/sort'

export function filterMovies(movies: Movie[], query: string, searchBy: SearchBy): Movie[] {
  const needle = query.trim().toLowerCase()
  if (!needle) return []

  return movies.filter((movie) =>
    searchBy === 'title'
      ? movie.title.toLowerCase().includes(needle)
      : movie.genres.some((genre) => genre.toLowerCase().includes(needle)),
  )
}

export function sortMovies(movies: Movie[], sortBy: SortBy): Movie[] {
  const compare =
    sortBy === 'rating'
      ? (a: Movie, b: Movie) => b.rating - a.rating
      : (a: Movie, b: Movie) => b.releaseYear - a.releaseYear

  return [...movies].sort(compare)
}

export function findSimilarMovies(movies: Movie[], movie: Movie): Movie[] {
  const genre = movie.genres[0]
  if (!genre) return []

  return sortMovies(
    movies.filter((other) => other.id !== movie.id && other.genres[0] === genre),
    'rating',
  )
}
