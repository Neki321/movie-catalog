import { searchMoviesByGenre, searchMoviesByTitle } from '@/api/tmdb'
import { changeSort } from './changeSort'
import { runSearch } from './runSearch'
import { searchByChanged } from './searchSlice'
import { setupStore } from './store'

vi.mock('@/api/tmdb')

describe('changeSort', () => {
  beforeEach(() => {
    vi.resetAllMocks()
    vi.mocked(searchMoviesByGenre).mockResolvedValue([])
    vi.mocked(searchMoviesByTitle).mockResolvedValue([])
  })

  it('loads the genre again with the new sorting', () => {
    const store = setupStore()
    store.dispatch(searchByChanged('genre'))
    store.dispatch(runSearch('horror'))

    store.dispatch(changeSort('releaseDate'))

    expect(store.getState().search.sortBy).toBe('releaseDate')
    expect(searchMoviesByGenre).toHaveBeenLastCalledWith('horror', 'releaseDate')
  })

  it('only re-sorts the movies found by title', () => {
    const store = setupStore()
    store.dispatch(runSearch('alien'))

    store.dispatch(changeSort('releaseDate'))

    expect(searchMoviesByTitle).toHaveBeenCalledTimes(1)
  })
})
