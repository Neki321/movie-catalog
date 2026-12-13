import { combineReducers, configureStore } from '@reduxjs/toolkit'
import movieDetailsReducer from './movieDetailsSlice'
import moviesReducer from './moviesSlice'
import searchReducer from './searchSlice'

const rootReducer = combineReducers({
  search: searchReducer,
  movies: moviesReducer,
  movieDetails: movieDetailsReducer,
})

export function setupStore(preloadedState?: Partial<RootState>) {
  return configureStore({ reducer: rootReducer, preloadedState })
}

export type RootState = ReturnType<typeof rootReducer>
export type AppStore = ReturnType<typeof setupStore>
export type AppDispatch = AppStore['dispatch']

export const store = setupStore()
