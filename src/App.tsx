import { useState } from 'react'
import { Layout } from '@/components/Layout'
import { MovieDetails } from '@/components/MovieDetails'
import { MovieList } from '@/components/MovieList'
import { ResultsBar } from '@/components/ResultsBar'
import { SearchForm } from '@/components/SearchForm'
import { SimilarMoviesBar } from '@/components/SimilarMoviesBar'
import { StatusMessage } from '@/components/StatusMessage'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { fetchMovieDetails } from '@/store/movieDetailsSlice'
import { fetchMovies } from '@/store/moviesSlice'
import { searchByChanged, searchSubmitted, sortByChanged } from '@/store/searchSlice'
import { selectVisibleMovies } from '@/store/selectors'
import type { Movie } from '@/types/movie'

function App() {
  const dispatch = useAppDispatch()
  const [selected, setSelected] = useState<Movie | null>(null)
  const searchBy = useAppSelector((state) => state.search.searchBy)
  const sortBy = useAppSelector((state) => state.search.sortBy)
  const submittedQuery = useAppSelector((state) => state.search.submitted.query)
  const status = useAppSelector((state) => state.movies.status)
  const movies = useAppSelector(selectVisibleMovies)
  const details = useAppSelector((state) => state.movieDetails)

  const handleSubmit = (query: string) => {
    dispatch(searchSubmitted(query))
    dispatch(fetchMovies({ query, searchBy }))
  }

  const handleSelect = (id: number) => {
    const movie = [...movies, ...details.similar].find((item) => item.id === id)
    if (!movie) return

    setSelected(movie)
    dispatch(fetchMovieDetails(id))
  }

  if (selected) {
    // the card data is shown right away, the full details replace it once loaded
    const movie = details.movie?.id === selected.id ? details.movie : selected

    return (
      <Layout
        hero={<MovieDetails movie={movie} onBack={() => setSelected(null)} />}
        toolbar={<SimilarMoviesBar genre={movie.genres[0]} />}
      >
        {details.status === 'loading' ? (
          <StatusMessage>Loading…</StatusMessage>
        ) : details.status === 'failed' ? (
          <StatusMessage isError>Could not load similar movies. Please try again.</StatusMessage>
        ) : (
          <MovieList movies={details.similar} onSelect={handleSelect} />
        )}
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
        <MovieList movies={movies} onSelect={handleSelect} />
      )}
    </Layout>
  )
}

export default App
