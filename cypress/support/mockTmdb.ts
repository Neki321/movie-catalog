import movies from '../../src/data/movies.json'

const genres = [...new Set(movies.flatMap((movie) => movie.genres))].map((name, index) => ({
  id: index + 1,
  name,
}))

const tmdbMovies = movies.map((movie) => ({
  id: movie.id,
  title: movie.title,
  release_date: `${movie.releaseYear}-01-01`,
  genre_ids: movie.genres.map((name) => genres.find((genre) => genre.name === name)!.id),
  overview: movie.overview,
  vote_average: movie.rating,
  poster_path: null,
}))

export function mockTmdb() {
  cy.intercept('GET', '**/genre/movie/list*', { genres })

  cy.intercept('GET', '**/search/movie?*', (request) => {
    const query = new URL(request.url).searchParams.get('query')!.toLowerCase()

    request.reply({
      results: tmdbMovies.filter((movie) => movie.title.toLowerCase().includes(query)),
    })
  })

  cy.intercept('GET', '**/discover/movie?*', (request) => {
    const ids = new URL(request.url).searchParams.get('with_genres')!.split('|').map(Number)

    request.reply({
      results: tmdbMovies.filter((movie) => movie.genre_ids.some((id) => ids.includes(id))),
    })
  })
}
