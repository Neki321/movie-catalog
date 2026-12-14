import type { Movie } from '@/types/movie'
import type { SortBy } from '@/types/sort'

const IMAGE_BASE_URL = 'https://image.tmdb.org/t/p/w500'

interface TmdbGenre {
  id: number
  name: string
}

interface TmdbMovie {
  id: number
  title: string
  release_date?: string
  genre_ids: number[]
  overview: string
  vote_average: number
  vote_count: number
  poster_path: string | null
}

type TmdbMovieDetails = Omit<TmdbMovie, 'genre_ids'> & {
  genres: TmdbGenre[]
  runtime: number | null
}

interface TmdbMovieList {
  results: TmdbMovie[]
}

async function request<T>(path: string, params: Record<string, string> = {}): Promise<T> {
  const query = new URLSearchParams(params).toString()
  const url = `${import.meta.env.VITE_API_BASE_URL}${path}${query ? `?${query}` : ''}`
  const response = await fetch(url, {
    headers: { Authorization: `Bearer ${import.meta.env.VITE_TMDB_TOKEN}` },
  })

  if (!response.ok) {
    const error = new Error(`TMDB request failed with status ${response.status}`)
    throw Object.assign(error, { code: String(response.status) })
  }

  return response.json() as Promise<T>
}

async function fetchGenres(): Promise<TmdbGenre[]> {
  const { genres } = await request<{ genres: TmdbGenre[] }>('/genre/movie/list')
  return genres
}

export async function fetchGenreNames(): Promise<string[]> {
  const genres = await fetchGenres()
  return genres.map((genre) => genre.name)
}

function toMovie(movie: TmdbMovie, genres: TmdbGenre[]): Movie {
  return {
    id: movie.id,
    title: movie.title,
    releaseYear: Number(movie.release_date?.slice(0, 4) ?? 0),
    genres: movie.genre_ids.flatMap((id) => genres.find((genre) => genre.id === id)?.name ?? []),
    // list endpoints have no runtime, only the movie details endpoint does
    runtime: 0,
    overview: movie.overview,
    rating: Math.round(movie.vote_average * 10) / 10,
    voteCount: movie.vote_count,
    posterUrl: movie.poster_path ? `${IMAGE_BASE_URL}${movie.poster_path}` : undefined,
  }
}

// without a minimum number of votes the lists are full of unknown movies
function discoverParams(sortBy: SortBy): Record<string, string> {
  if (sortBy === 'rating') {
    return { sort_by: 'vote_average.desc', 'vote_count.gte': '500' }
  }

  return {
    sort_by: 'primary_release_date.desc',
    'primary_release_date.lte': new Date().toISOString().slice(0, 10),
    'vote_count.gte': '10',
  }
}

export async function searchMoviesByTitle(query: string): Promise<Movie[]> {
  const [genres, list] = await Promise.all([
    fetchGenres(),
    request<TmdbMovieList>('/search/movie', { query }),
  ])

  return list.results.map((movie) => toMovie(movie, genres))
}

export async function searchMoviesByGenre(query: string, sortBy: SortBy): Promise<Movie[]> {
  const genres = await fetchGenres()
  const needle = query.trim().toLowerCase()
  const ids = genres
    .filter((genre) => needle && genre.name.toLowerCase().includes(needle))
    .map((genre) => genre.id)

  if (ids.length === 0) return []

  const list = await request<TmdbMovieList>('/discover/movie', {
    with_genres: ids.join('|'),
    ...discoverParams(sortBy),
  })

  return list.results.map((movie) => toMovie(movie, genres))
}

export async function fetchMovieWithSimilar(
  id: number,
): Promise<{ movie: Movie; similar: Movie[] }> {
  const [genres, details] = await Promise.all([
    fetchGenres(),
    request<TmdbMovieDetails>(`/movie/${id}`),
  ])
  const genreIds = details.genres.map((genre) => genre.id)
  const movie = {
    ...toMovie({ ...details, genre_ids: genreIds }, details.genres),
    runtime: details.runtime ?? 0,
  }

  if (genreIds.length === 0) return { movie, similar: [] }

  const list = await request<TmdbMovieList>('/discover/movie', {
    with_genres: String(genreIds[0]),
  })
  const similar = list.results
    .filter((other) => other.id !== id)
    .map((other) => toMovie(other, genres))

  return { movie, similar }
}
