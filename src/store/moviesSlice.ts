import { createSlice } from '@reduxjs/toolkit'
import moviesData from '@/data/movies.json'
import type { Movie } from '@/types/movie'

export interface MoviesState {
  items: Movie[]
}

const initialState: MoviesState = {
  items: moviesData,
}

const moviesSlice = createSlice({
  name: 'movies',
  initialState,
  reducers: {},
})

export default moviesSlice.reducer
