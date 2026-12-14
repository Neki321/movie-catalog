export interface Movie {
  id: number
  title: string
  releaseYear: number
  genres: string[]
  runtime: number
  overview: string
  rating: number
  voteCount?: number
  posterUrl?: string
}
