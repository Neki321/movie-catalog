import { fetchMovieWithSimilar } from '@/api/tmdb'
import type { Movie } from '@/types/movie'
import movieDetailsReducer, { fetchMovieDetails, initialState } from './movieDetailsSlice'
import { setupStore } from './store'

vi.mock('@/api/tmdb')

function createMovie(id: number, rating: number): Movie {
  return {
    id,
    title: `Movie ${id}`,
    releaseYear: 2000,
    genres: [],
    runtime: 0,
    overview: '',
    rating,
  }
}

const movie = createMovie(1, 8)

describe('movie details reducer', () => {
  it('drops the previous movie while loading the next one', () => {
    const state = movieDetailsReducer(
      { ...initialState, movie, similar: [createMovie(2, 5)] },
      fetchMovieDetails.pending('1', 3),
    )

    expect(state.status).toBe('loading')
    expect(state.movie).toBeNull()
    expect(state.similar).toEqual([])
  })

  it('ignores the response of an outdated request', () => {
    const loading = movieDetailsReducer(initialState, fetchMovieDetails.pending('2', 3))

    const state = movieDetailsReducer(
      loading,
      fetchMovieDetails.fulfilled({ movie, similar: [] }, '1', 1),
    )

    expect(state).toEqual(loading)
  })
})

describe('fetchMovieDetails', () => {
  it('stores the movie and similar movies, best rating first', async () => {
    vi.mocked(fetchMovieWithSimilar).mockResolvedValue({
      movie,
      similar: [createMovie(2, 5), createMovie(3, 9)],
    })
    const store = setupStore()

    await store.dispatch(fetchMovieDetails(1))

    expect(fetchMovieWithSimilar).toHaveBeenCalledWith(1)
    expect(store.getState().movieDetails.status).toBe('succeeded')
    expect(store.getState().movieDetails.movie).toEqual(movie)
    expect(store.getState().movieDetails.similar.map((other) => other.id)).toEqual([3, 2])
  })

  it('marks the movie as not found when the api answers 404', async () => {
    vi.mocked(fetchMovieWithSimilar).mockRejectedValue(
      Object.assign(new Error('Not found'), { code: '404' }),
    )
    const store = setupStore()

    await store.dispatch(fetchMovieDetails(1))

    expect(store.getState().movieDetails.status).toBe('notFound')
  })

  it('marks the state as failed when the request fails', async () => {
    vi.mocked(fetchMovieWithSimilar).mockRejectedValue(new Error('Network down'))
    const store = setupStore()

    await store.dispatch(fetchMovieDetails(1))

    expect(store.getState().movieDetails.status).toBe('failed')
  })
})
