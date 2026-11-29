import { useState } from 'react'
import { Layout } from '@/components/Layout'
import { MovieDetails } from '@/components/MovieDetails'
import { MovieList } from '@/components/MovieList'
import { ResultsBar } from '@/components/ResultsBar'
import { SearchForm } from '@/components/SearchForm'
import { SimilarMoviesBar } from '@/components/SimilarMoviesBar'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { searchByChanged, searchSubmitted, sortByChanged } from '@/store/searchSlice'
import { selectMovieById, selectMovies, selectVisibleMovies } from '@/store/selectors'
import { findSimilarMovies } from '@/utils/movies'

function App() {
  const dispatch = useAppDispatch()
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const searchBy = useAppSelector((state) => state.search.searchBy)
  const sortBy = useAppSelector((state) => state.search.sortBy)
  const submittedQuery = useAppSelector((state) => state.search.submitted.query)
  const movies = useAppSelector(selectVisibleMovies)
  const allMovies = useAppSelector(selectMovies)
  const selectedMovie = useAppSelector((state) => selectMovieById(state, selectedId))

  if (selectedMovie) {
    return (
      <Layout
        hero={<MovieDetails movie={selectedMovie} onBack={() => setSelectedId(null)} />}
        toolbar={<SimilarMoviesBar genre={selectedMovie.genres[0]} />}
      >
        <MovieList movies={findSimilarMovies(allMovies, selectedMovie)} onSelect={setSelectedId} />
      </Layout>
    )
  }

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
      <MovieList movies={movies} onSelect={setSelectedId} />
    </Layout>
  )
}

export default App
