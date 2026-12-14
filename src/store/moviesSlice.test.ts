import { searchMoviesByGenre, searchMoviesByTitle } from '@/api/tmdb'
import type { Movie } from '@/types/movie'
import moviesReducer, { fetchMovies, initialState } from './moviesSlice'
import { setupStore } from './store'

vi.mock('@/api/tmdb')

const movie: Movie = {
  id: 1,
  title: 'Inception',
  releaseYear: 2010,
  genres: ['Action'],
  runtime: 0,
  overview: '',
  rating: 8.4,
}

const args = { query: 'inception', searchBy: 'title' as const, sortBy: 'rating' as const }

describe('movies reducer', () => {
  it('starts loading and clears the old error', () => {
    const state = moviesReducer(
      { ...initialState, status: 'failed', error: 'Old error' },
      fetchMovies.pending('1', args),
    )

    expect(state.status).toBe('loading')
    expect(state.error).toBeNull()
  })

  it('ignores the response of an outdated request', () => {
    const loading = moviesReducer(initialState, fetchMovies.pending('2', args))

    const state = moviesReducer(loading, fetchMovies.fulfilled([movie], '1', args))

    expect(state).toEqual(loading)
  })

  it('ignores the error of an outdated request', () => {
    const loading = moviesReducer(initialState, fetchMovies.pending('2', args))

    const state = moviesReducer(loading, fetchMovies.rejected(new Error('Late'), '1', args))

    expect(state).toEqual(loading)
  })
})

describe('fetchMovies', () => {
  beforeEach(() => {
    vi.resetAllMocks()
  })

  it('stores the movies found by title', async () => {
    vi.mocked(searchMoviesByTitle).mockResolvedValue([movie])
    const store = setupStore()

    await store.dispatch(fetchMovies(args))

    expect(searchMoviesByTitle).toHaveBeenCalledWith('inception')
    expect(store.getState().movies.status).toBe('succeeded')
    expect(store.getState().movies.items).toEqual([movie])
  })

  it('searches by genre when asked to', async () => {
    vi.mocked(searchMoviesByGenre).mockResolvedValue([movie])
    const store = setupStore()

    await store.dispatch(fetchMovies({ query: 'action', searchBy: 'genre', sortBy: 'rating' }))

    expect(searchMoviesByGenre).toHaveBeenCalledWith('action', 'rating')
    expect(searchMoviesByTitle).not.toHaveBeenCalled()
  })

  it('does not call the api for an empty query', async () => {
    const store = setupStore()

    await store.dispatch(fetchMovies({ ...args, query: '' }))

    expect(searchMoviesByTitle).not.toHaveBeenCalled()
    expect(store.getState().movies.items).toEqual([])
  })

  it('stores the error message when the request fails', async () => {
    vi.mocked(searchMoviesByTitle).mockRejectedValue(new Error('Network down'))
    const store = setupStore()

    await store.dispatch(fetchMovies(args))

    expect(store.getState().movies.status).toBe('failed')
    expect(store.getState().movies.error).toBe('Network down')
    expect(store.getState().movies.items).toEqual([])
  })
})
