import { useEffect } from 'react'
import { useLocation, useNavigate, useParams, useSearchParams } from 'react-router'
import { Layout } from '@/components/Layout'
import { MovieList } from '@/components/MovieList'
import { ResultsBar } from '@/components/ResultsBar'
import { SearchForm } from '@/components/SearchForm'
import { StatusMessage } from '@/components/StatusMessage'
import { useGenreSearch } from '@/hooks/useGenreSearch'
import { usePageMeta } from '@/hooks/usePageMeta'
import { changeSort } from '@/store/changeSort'
import { fetchGenreList } from '@/store/genresSlice'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { runSearch } from '@/store/runSearch'
import { searchByChanged } from '@/store/searchSlice'
import { selectVisibleMovies } from '@/store/selectors'
import { filmPath, searchPath } from '@/utils/paths'

export function SearchPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const searchGenre = useGenreSearch()
  const { query = '' } = useParams()
  const { key: locationKey } = useLocation()
  const [searchParams] = useSearchParams()
  const urlSearchBy = searchParams.get('by') === 'genre' ? 'genre' : 'title'
  const searchBy = useAppSelector((state) => state.search.searchBy)
  const sortBy = useAppSelector((state) => state.search.sortBy)
  const status = useAppSelector((state) => state.movies.status)
  const movies = useAppSelector(selectVisibleMovies)
  const genres = useAppSelector((state) => state.genres.items)

  usePageMeta(query && `Search: ${query}`)

  useEffect(() => {
    if (searchBy === 'genre') dispatch(fetchGenreList())
  }, [dispatch, searchBy])

  // locationKey changes on every submit, so the same query can be searched again
  useEffect(() => {
    if (query) dispatch(searchByChanged(urlSearchBy))
    dispatch(runSearch(query))
  }, [dispatch, query, urlSearchBy, locationKey])

  return (
    <Layout
      hero={
        <SearchForm
          initialQuery={query}
          searchBy={searchBy}
          genres={genres}
          onGenreSelect={searchGenre}
          onSearchByChange={(value) => dispatch(searchByChanged(value))}
          onSubmit={(value) =>
            navigate(searchPath(value, searchBy), {
              replace: value === query && searchBy === urlSearchBy,
            })
          }
          onLiveSearch={(value) => navigate(searchPath(value, searchBy), { replace: true })}
        />
      }
      toolbar={
        <ResultsBar
          count={movies.length}
          sortBy={sortBy}
          onSortChange={(value) => dispatch(changeSort(value))}
        />
      }
    >
      {status === 'loading' ? (
        <StatusMessage>Loading…</StatusMessage>
      ) : status === 'failed' ? (
        <StatusMessage isError>Could not load movies. Please try again.</StatusMessage>
      ) : (
        <MovieList
          movies={movies}
          onSelect={(id) => navigate(filmPath(id))}
          onGenreSelect={searchGenre}
        />
      )}
    </Layout>
  )
}
