import { useState } from 'react'
import { Layout } from '@/components/Layout'
import { MovieList } from '@/components/MovieList'
import { ResultsBar } from '@/components/ResultsBar'
import { SearchForm } from '@/components/SearchForm'
import moviesData from '@/data/movies.json'
import type { Movie } from '@/types/movie'
import type { SearchBy } from '@/types/search'
import type { SortBy } from '@/types/sort'

// Temporary: the data is imported statically and the state is local.
// Later it is fetched over HTTP and lives in the Redux store.
const movies: Movie[] = moviesData

function App() {
  const [searchBy, setSearchBy] = useState<SearchBy>('title')
  const [sortBy, setSortBy] = useState<SortBy>('rating')
  const [query, setQuery] = useState('')

  return (
    <Layout
      hero={<SearchForm searchBy={searchBy} onSearchByChange={setSearchBy} onSubmit={setQuery} />}
      toolbar={<ResultsBar count={movies.length} sortBy={sortBy} onSortChange={setSortBy} />}
    >
      {query && <p>{`Searching for "${query}" by ${searchBy}`}</p>}
      <MovieList movies={movies} />
    </Layout>
  )
}

export default App
