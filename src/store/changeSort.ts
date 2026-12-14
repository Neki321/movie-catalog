import type { SortBy } from '@/types/sort'
import { fetchMovies } from './moviesSlice'
import { sortByChanged } from './searchSlice'
import type { AppDispatch, RootState } from './store'

export const changeSort =
  (sortBy: SortBy) => (dispatch: AppDispatch, getState: () => RootState) => {
    dispatch(sortByChanged(sortBy))
    const { query, searchBy } = getState().search.submitted

    // a genre has thousands of movies, so TMDB has to pick the top ones for each sorting
    if (query && searchBy === 'genre') dispatch(fetchMovies({ query, searchBy, sortBy }))
  }
