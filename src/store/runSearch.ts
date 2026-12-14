import { fetchMovies } from './moviesSlice'
import { searchSubmitted } from './searchSlice'
import type { AppDispatch, RootState } from './store'

export const runSearch = (query: string) => (dispatch: AppDispatch, getState: () => RootState) => {
  dispatch(searchSubmitted(query))
  const { searchBy, sortBy } = getState().search
  dispatch(fetchMovies({ query, searchBy, sortBy }))
}
