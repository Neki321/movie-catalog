import { render } from '@testing-library/react'
import type { Movie } from '@/types/movie'
import { MovieStructuredData } from './MovieStructuredData'

const movie: Movie = {
  id: 7,
  title: 'Inception',
  releaseYear: 2010,
  genres: ['Action'],
  runtime: 148,
  overview: 'A thief who steals secrets from dreams.',
  rating: 8.4,
  voteCount: 37000,
}

function renderData(value: Movie) {
  const { container } = render(<MovieStructuredData movie={value} />)

  return JSON.parse(container.querySelector('script')!.textContent!)
}

describe('MovieStructuredData', () => {
  it('describes the movie for search engines', () => {
    const data = renderData(movie)

    expect(data).toMatchObject({ '@type': 'Movie', name: 'Inception', datePublished: '2010' })
    expect(data.aggregateRating.ratingCount).toBe(37000)
  })

  it('leaves out the rating when there are no votes', () => {
    expect(renderData({ ...movie, voteCount: 0 })).not.toHaveProperty('aggregateRating')
  })
})
