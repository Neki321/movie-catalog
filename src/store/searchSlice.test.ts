import reducer, {
  initialState,
  searchByChanged,
  searchSubmitted,
  sortByChanged,
} from './searchSlice'

describe('searchSlice', () => {
  it('starts with an empty search sorted by rating', () => {
    expect(reducer(undefined, { type: 'unknown' })).toEqual({
      searchBy: 'title',
      sortBy: 'rating',
      submitted: { query: '', searchBy: 'title' },
    })
  })

  it('changes the search type', () => {
    expect(reducer(initialState, searchByChanged('genre')).searchBy).toBe('genre')
  })

  it('changes the sort type', () => {
    expect(reducer(initialState, sortByChanged('releaseDate')).sortBy).toBe('releaseDate')
  })

  it('stores the submitted query together with the current search type', () => {
    const withGenre = reducer(initialState, searchByChanged('genre'))

    const state = reducer(withGenre, searchSubmitted('drama'))

    expect(state.submitted).toEqual({ query: 'drama', searchBy: 'genre' })
  })

  it('keeps the submitted search type when the toggle changes later', () => {
    const submitted = reducer(initialState, searchSubmitted('nolan'))

    const state = reducer(submitted, searchByChanged('genre'))

    expect(state.searchBy).toBe('genre')
    expect(state.submitted).toEqual({ query: 'nolan', searchBy: 'title' })
  })
})
