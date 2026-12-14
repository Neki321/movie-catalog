import type { Movie } from '@/types/movie'

interface MovieStructuredDataProps {
  movie: Movie
}

export function MovieStructuredData({ movie }: MovieStructuredDataProps) {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Movie',
    name: movie.title,
    description: movie.overview,
    genre: movie.genres,
    image: movie.posterUrl,
    datePublished: movie.releaseYear ? String(movie.releaseYear) : undefined,
    aggregateRating: movie.voteCount
      ? {
          '@type': 'AggregateRating',
          ratingValue: movie.rating,
          ratingCount: movie.voteCount,
          bestRating: 10,
        }
      : undefined,
  }

  return <script type="application/ld+json">{JSON.stringify(data)}</script>
}
