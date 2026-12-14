export interface Movie {
  id: number
  title: string
  releaseYear: number
  genres: string[]
  /** Duration in minutes. */
  runtime: number
  overview: string
  /** Average rating, 0-10. */
  rating: number
  voteCount?: number
  /** Optional poster image URL; a placeholder is shown when missing. */
  posterUrl?: string
}
