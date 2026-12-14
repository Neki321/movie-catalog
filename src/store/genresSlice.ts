import { createAsyncThunk, createSlice } from '@reduxjs/toolkit'
import { fetchGenreNames } from '@/api/tmdb'

export interface GenresState {
  items: string[]
  status: 'idle' | 'loading' | 'succeeded' | 'failed'
}

export const initialState: GenresState = { items: [], status: 'idle' }

export const fetchGenreList = createAsyncThunk<string[], void, { state: { genres: GenresState } }>(
  'genres/fetch',
  () => fetchGenreNames(),
  {
    condition: (_, { getState }) => {
      const { status } = getState().genres

      return status === 'idle' || status === 'failed'
    },
  },
)

const genresSlice = createSlice({
  name: 'genres',
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchGenreList.pending, (state) => {
        state.status = 'loading'
      })
      .addCase(fetchGenreList.fulfilled, (state, action) => {
        state.status = 'succeeded'
        state.items = action.payload
      })
      .addCase(fetchGenreList.rejected, (state) => {
        state.status = 'failed'
      })
  },
})

export default genresSlice.reducer
