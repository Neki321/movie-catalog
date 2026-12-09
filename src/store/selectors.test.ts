import type { Movie } from '@/types/movie'
import { initialState as moviesInitialState } from './moviesSlice'
import { selectMovieById, selectVisibleMovies } from './selectors'
import { initialState } from './searchSlice'
import { setupStore } from './store'

function createMovie(id: number, title: string, genres: string[], rating: number): Movie {
  return { id, title, releaseYear: 2000 + id, genres, runtime: 100, overview: '', rating }
}

const items = [
  createMovie(1, 'Alpha', ['Drama'], 6),
  createMovie(2, 'Beta', ['Drama', 'War'], 9),
  createMovie(3, 'Gamma', ['Comedy'], 7),
]

function createState(search: Partial<typeof initialState>) {
  const store = setupStore({
    movies: { ...moviesInitialState, items },
    search: { ...initialState, ...search },
  })
  return store.getState()
}

describe('selectVisibleMovies', () => {
  it('sorts the loaded movies by rating by default', () => {
    expect(selectVisibleMovies(createState({})).map((movie) => movie.title)).toEqual([
      'Beta',
      'Gamma',
      'Alpha',
    ])
  })

  it('uses the selected sort type', () => {
    const state = createState({ sortBy: 'releaseDate' })

    expect(selectVisibleMovies(state).map((movie) => movie.title)).toEqual([
      'Gamma',
      'Beta',
      'Alpha',
    ])
  })
})

describe('selectMovieById', () => {
  it('finds a movie by its id', () => {
    expect(selectMovieById(createState({}), 2)?.title).toBe('Beta')
  })

  it('returns nothing for a missing id or no selection', () => {
    expect(selectMovieById(createState({}), 99)).toBeUndefined()
    expect(selectMovieById(createState({}), null)).toBeUndefined()
  })
})
