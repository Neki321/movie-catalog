import { Layout } from '@/components/Layout'
import { MovieList } from '@/components/MovieList'
import { ResultsBar } from '@/components/ResultsBar'
import { SearchForm } from '@/components/SearchForm'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { searchByChanged, searchSubmitted, sortByChanged } from '@/store/searchSlice'
import { selectVisibleMovies } from '@/store/selectors'

function App() {
  const dispatch = useAppDispatch()
  const searchBy = useAppSelector((state) => state.search.searchBy)
  const sortBy = useAppSelector((state) => state.search.sortBy)
  const submittedQuery = useAppSelector((state) => state.search.submitted.query)
  const movies = useAppSelector(selectVisibleMovies)

  return (
    <Layout
      hero={
        <SearchForm
          initialQuery={submittedQuery}
          searchBy={searchBy}
          onSearchByChange={(value) => dispatch(searchByChanged(value))}
          onSubmit={(query) => dispatch(searchSubmitted(query))}
        />
      }
      toolbar={
        <ResultsBar
          count={movies.length}
          sortBy={sortBy}
          onSortChange={(value) => dispatch(sortByChanged(value))}
        />
      }
    >
      <MovieList movies={movies} />
    </Layout>
  )
}

export default App
