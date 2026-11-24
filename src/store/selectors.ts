import { createSelector } from '@reduxjs/toolkit'
import { filterMovies, sortMovies } from '@/utils/movies'
import type { RootState } from './store'

const selectMovies = (state: RootState) => state.movies.items
const selectSubmitted = (state: RootState) => state.search.submitted
const selectSortBy = (state: RootState) => state.search.sortBy

export const selectVisibleMovies = createSelector(
  [selectMovies, selectSubmitted, selectSortBy],
  (movies, submitted, sortBy) =>
    sortMovies(filterMovies(movies, submitted.query, submitted.searchBy), sortBy),
)
