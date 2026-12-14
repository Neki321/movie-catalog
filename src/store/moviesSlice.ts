import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { searchMoviesByGenre, searchMoviesByTitle } from '@/api/tmdb'
import type { Movie } from '@/types/movie'
import type { SearchBy } from '@/types/search'
import type { SortBy } from '@/types/sort'

export interface MoviesState {
  items: Movie[]
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
  error: string | null
  currentRequestId: string | null
}

export const initialState: MoviesState = {
  items: [],
  status: 'idle',
  error: null,
  currentRequestId: null,
}

export const fetchMovies = createAsyncThunk(
  'movies/fetch',
  ({ query, searchBy, sortBy }: { query: string; searchBy: SearchBy; sortBy: SortBy }) => {
    if (!query) return Promise.resolve([])

    return searchBy === 'title' ? searchMoviesByTitle(query) : searchMoviesByGenre(query, sortBy)
  },
)

const moviesSlice = createSlice({
  name: 'movies',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMovies.pending, (state, action) => {
        state.status = 'loading'
        state.error = null
        state.currentRequestId = action.meta.requestId
      })
      .addCase(fetchMovies.fulfilled, (state, action) => {
        // a slow response of an older search must not overwrite a newer one
        if (action.meta.requestId !== state.currentRequestId) return

        state.status = 'succeeded'
        state.items = action.payload
      })
      .addCase(fetchMovies.rejected, (state, action) => {
        if (action.meta.requestId !== state.currentRequestId) return

        state.status = 'failed'
        state.items = []
        state.error = action.error.message ?? 'Something went wrong'
      })
  },
})

export default moviesSlice.reducer
