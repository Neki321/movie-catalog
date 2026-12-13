import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { fetchMovieWithSimilar } from '@/api/tmdb'
import type { Movie } from '@/types/movie'
import { sortMovies } from '@/utils/movies'

export interface MovieDetailsState {
  movie: Movie | null
  similar: Movie[]
  status: 'idle' | 'loading' | 'succeeded' | 'failed' | 'notFound'
  currentRequestId: string | null
}

export const initialState: MovieDetailsState = {
  movie: null,
  similar: [],
  status: 'idle',
  currentRequestId: null,
}

export const fetchMovieDetails = createAsyncThunk('movieDetails/fetch', (id: number) =>
  fetchMovieWithSimilar(id),
)

const movieDetailsSlice = createSlice({
  name: 'movieDetails',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchMovieDetails.pending, (state, action) => {
        state.status = 'loading'
        state.movie = null
        state.similar = []
        state.currentRequestId = action.meta.requestId
      })
      .addCase(fetchMovieDetails.fulfilled, (state, action) => {
        if (action.meta.requestId !== state.currentRequestId) return

        state.status = 'succeeded'
        state.movie = action.payload.movie
        state.similar = sortMovies(action.payload.similar, 'rating')
      })
      .addCase(fetchMovieDetails.rejected, (state, action) => {
        if (action.meta.requestId !== state.currentRequestId) return

        state.status = action.error.code === '404' ? 'notFound' : 'failed'
      })
  },
})

export default movieDetailsSlice.reducer
