import { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router'
import { Layout } from '@/components/Layout'
import { MovieDetails } from '@/components/MovieDetails'
import { MovieList } from '@/components/MovieList'
import { MovieStructuredData } from '@/components/MovieStructuredData'
import { NotFound } from '@/components/NotFound'
import { SimilarMoviesBar } from '@/components/SimilarMoviesBar'
import { StatusMessage } from '@/components/StatusMessage'
import { useGenreSearch } from '@/hooks/useGenreSearch'
import { usePageMeta } from '@/hooks/usePageMeta'
import { useAppDispatch, useAppSelector } from '@/store/hooks'
import { fetchMovieDetails } from '@/store/movieDetailsSlice'
import { filmPath, searchPath } from '@/utils/paths'

export function FilmPage() {
  const dispatch = useAppDispatch()
  const navigate = useNavigate()
  const searchGenre = useGenreSearch()
  const id = Number(useParams().id)
  const isValidId = Number.isInteger(id) && id > 0
  const { movie, similar, status } = useAppSelector((state) => state.movieDetails)
  const lastSearch = useAppSelector((state) => state.search.submitted)

  useEffect(() => {
    if (isValidId) dispatch(fetchMovieDetails(id))
  }, [dispatch, id, isValidId])

  useEffect(() => {
    window.scrollTo(0, 0)
  }, [id])

  const isNotFound = !isValidId || status === 'notFound'
  const current = movie?.id === id ? movie : null

  usePageMeta(isNotFound ? 'Page not found' : current?.title, current?.overview)

  if (isNotFound) return <NotFound />

  const goBack = () => navigate(searchPath(lastSearch.query, lastSearch.searchBy))

  if (movie?.id !== id) {
    return (
      <Layout>
        {status === 'failed' ? (
          <StatusMessage isError>Could not load the movie. Please try again.</StatusMessage>
        ) : (
          <StatusMessage>Loading…</StatusMessage>
        )}
      </Layout>
    )
  }

  return (
    <Layout
      hero={<MovieDetails movie={movie} onBack={goBack} onGenreSelect={searchGenre} />}
      toolbar={<SimilarMoviesBar title={movie.title} />}
    >
      <MovieStructuredData movie={movie} />
      {similar.length === 0 ? (
        <StatusMessage>No similar films yet.</StatusMessage>
      ) : (
        <MovieList
          movies={similar}
          onSelect={(otherId) => navigate(filmPath(otherId))}
          onGenreSelect={searchGenre}
        />
      )}
    </Layout>
  )
}
