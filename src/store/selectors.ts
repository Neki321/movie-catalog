import { createSelector } from '@reduxjs/toolkit'
import { sortMovies } from '@/utils/movies'
import type { RootState } from './store'

const selectMovies = (state: RootState) => state.movies.items
const selectSortBy = (state: RootState) => state.search.sortBy

export const selectVisibleMovies = createSelector([selectMovies, selectSortBy], sortMovies)
