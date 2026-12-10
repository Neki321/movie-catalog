import { createSelector } from '@reduxjs/toolkit'
import { sortMovies } from '@/utils/movies'
import type { RootState } from './store'

export const selectMovies = (state: RootState) => state.movies.items
const selectSortBy = (state: RootState) => state.search.sortBy

export const selectVisibleMovies = createSelector([selectMovies, selectSortBy], sortMovies)

export const selectMovieById = (state: RootState, id: number | null) =>
  id === null ? undefined : state.movies.items.find((movie) => movie.id === id)
