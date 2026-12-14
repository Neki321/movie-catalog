import { fetchMovieWithSimilar, searchMoviesByGenre, searchMoviesByTitle } from './tmdb'

const genres = [
  { id: 28, name: 'Action' },
  { id: 53, name: 'Thriller' },
]

const tmdbMovie = {
  id: 27205,
  title: 'Inception',
  release_date: '2010-07-15',
  genre_ids: [28],
  overview: 'A thief who steals secrets from dreams.',
  vote_average: 8.369,
  vote_count: 37000,
  poster_path: '/inception.jpg',
}

const fetchMock = vi.fn()

function respondWith(movies: unknown[]) {
  fetchMock.mockImplementation(async (url: string) =>
    Response.json(url.includes('/genre/movie/list') ? { genres } : { results: movies }),
  )
}

describe('tmdb api', () => {
  beforeEach(() => {
    vi.stubGlobal('fetch', fetchMock)
  })

  afterEach(() => {
    vi.unstubAllGlobals()
    fetchMock.mockReset()
  })

  it('maps a TMDB movie to the app movie', async () => {
    respondWith([tmdbMovie])

    await expect(searchMoviesByTitle('inception')).resolves.toEqual([
      {
        id: 27205,
        title: 'Inception',
        releaseYear: 2010,
        genres: ['Action'],
        runtime: 0,
        overview: 'A thief who steals secrets from dreams.',
        rating: 8.4,
        voteCount: 37000,
        posterUrl: 'https://image.tmdb.org/t/p/w500/inception.jpg',
      },
    ])
  })

  it('keeps the genre order of the movie', async () => {
    respondWith([{ ...tmdbMovie, genre_ids: [53, 28] }])

    const [movie] = await searchMoviesByTitle('inception')

    expect(movie.genres).toEqual(['Thriller', 'Action'])
  })

  it('handles a movie without a poster and release date', async () => {
    respondWith([{ ...tmdbMovie, poster_path: null, release_date: '' }])

    const [movie] = await searchMoviesByTitle('inception')

    expect(movie.posterUrl).toBeUndefined()
    expect(movie.releaseYear).toBe(0)
  })

  it('sends the title query with the authorization header', async () => {
    respondWith([])

    await searchMoviesByTitle('dark knight')

    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining('/search/movie?query=dark+knight'),
      { headers: { Authorization: expect.stringContaining('Bearer ') } },
    )
  })

  it('discovers movies by the id of the matching genre', async () => {
    respondWith([tmdbMovie])

    const movies = await searchMoviesByGenre('Thrill', 'rating')

    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining('/discover/movie?with_genres=53'),
      expect.anything(),
    )
    expect(movies).toHaveLength(1)
  })

  it('asks TMDB to sort the genre by rating or by release date', async () => {
    respondWith([])

    await searchMoviesByGenre('action', 'rating')
    await searchMoviesByGenre('action', 'releaseDate')

    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining('sort_by=vote_average.desc'),
      expect.anything(),
    )
    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining('sort_by=primary_release_date.desc'),
      expect.anything(),
    )
  })

  it('returns nothing for an unknown genre without requesting movies', async () => {
    respondWith([tmdbMovie])

    await expect(searchMoviesByGenre('unknown', 'rating')).resolves.toEqual([])
    expect(fetchMock).toHaveBeenCalledTimes(1)
  })

  it('loads the movie with its runtime and the recommended movies', async () => {
    fetchMock.mockImplementation(async (url: string) => {
      if (url.includes('/genre/movie/list')) return Response.json({ genres })
      if (url.includes('/recommendations')) {
        return Response.json({ results: [{ ...tmdbMovie, id: 2, title: 'Tenet' }] })
      }
      return Response.json({ ...tmdbMovie, genres: [genres[1], genres[0]], runtime: 148 })
    })

    const { movie, similar } = await fetchMovieWithSimilar(27205)

    expect(movie.runtime).toBe(148)
    expect(movie.genres).toEqual(['Thriller', 'Action'])
    expect(similar.map((other) => other.title)).toEqual(['Tenet'])
    expect(fetchMock).toHaveBeenCalledWith(
      expect.stringContaining('/movie/27205/recommendations'),
      expect.anything(),
    )
  })

  it('uses zero when TMDB does not know the runtime', async () => {
    fetchMock.mockImplementation(async (url: string) => {
      if (url.includes('/genre/movie/list')) return Response.json({ genres })
      if (url.includes('/recommendations')) return Response.json({ results: [] })
      return Response.json({ ...tmdbMovie, genres: [], runtime: null })
    })

    const { movie, similar } = await fetchMovieWithSimilar(27205)

    expect(movie.runtime).toBe(0)
    expect(similar).toEqual([])
  })

  it('throws when the request fails', async () => {
    fetchMock.mockImplementation(async () => new Response(null, { status: 401 }))

    await expect(searchMoviesByTitle('inception')).rejects.toThrow('status 401')
  })
})
