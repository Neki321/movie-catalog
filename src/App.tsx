import { useState } from 'react'
import { Layout } from '@/components/Layout'
import { MovieDetails } from '@/components/MovieDetails'
import { MovieList } from '@/components/MovieList'
import { ResultsBar } from '@/components/ResultsBar'
import { SearchForm } from '@/components/SearchForm'
import { SimilarMoviesBar } from '@/components/SimilarMoviesBar'
import { StatusMessage } from '@/components/StatusMessage'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { fetchMovies } from '@/store/moviesSlice'
import { searchByChanged, searchSubmitted, sortByChanged } from '@/store/searchSlice'
import { selectMovieById, selectMovies, selectVisibleMovies } from '@/store/selectors'
import { findSimilarMovies } from '@/utils/movies'

function App() {
  const dispatch = useAppDispatch()
  const [selectedId, setSelectedId] = useState<number | null>(null)
  const searchBy = useAppSelector((state) => state.search.searchBy)
  const sortBy = useAppSelector((state) => state.search.sortBy)
  const submittedQuery = useAppSelector((state) => state.search.submitted.query)
  const status = useAppSelector((state) => state.movies.status)
  const movies = useAppSelector(selectVisibleMovies)
  const allMovies = useAppSelector(selectMovies)
  const selectedMovie = useAppSelector((state) => selectMovieById(state, selectedId))

  const handleSubmit = (query: string) => {
    dispatch(searchSubmitted(query))
    dispatch(fetchMovies({ query, searchBy }))
  }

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
          onSubmit={handleSubmit}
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
      {status === 'loading' ? (
        <StatusMessage>Loading…</StatusMessage>
      ) : status === 'failed' ? (
        <StatusMessage isError>Could not load movies. Please try again.</StatusMessage>
      ) : (
        <MovieList movies={movies} onSelect={setSelectedId} />
      )}
    </Layout>
  )
}

export default App
