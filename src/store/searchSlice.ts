import { createSlice } from '@reduxjs/toolkit'
import type { PayloadAction } from '@reduxjs/toolkit'
import type { SearchBy } from '@/types/search'
import type { SortBy } from '@/types/sort'

export interface SearchState {
  searchBy: SearchBy
  sortBy: SortBy
  submitted: {
    query: string
    searchBy: SearchBy
  }
}

export const initialState: SearchState = {
  searchBy: 'title',
  sortBy: 'rating',
  submitted: { query: '', searchBy: 'title' },
}

const searchSlice = createSlice({
  name: 'search',
  initialState,
  reducers: {
    searchByChanged(state, action: PayloadAction<SearchBy>) {
      state.searchBy = action.payload
    },
    sortByChanged(state, action: PayloadAction<SortBy>) {
      state.sortBy = action.payload
    },
    searchSubmitted(state, action: PayloadAction<string>) {
      state.submitted = { query: action.payload, searchBy: state.searchBy }
    },
  },
})

export const { searchByChanged, sortByChanged, searchSubmitted } = searchSlice.actions
export default searchSlice.reducer
