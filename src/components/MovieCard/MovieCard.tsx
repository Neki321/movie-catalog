import { GenreList } from '@/components/GenreList'
import { Poster } from '@/components/Poster'
import type { Movie } from '@/types/movie'
import styles from './MovieCard.module.css'

interface MovieCardProps {
  movie: Movie
  onSelect?: (id: number) => void
  onGenreSelect?: (genre: string) => void
}

export function MovieCard({ movie, onSelect, onGenreSelect }: MovieCardProps) {
  return (
    <article className={styles.card}>
      <Poster id={movie.id} title={movie.title} url={movie.posterUrl} />
      <div className={styles.row}>
        <h3 className={styles.title}>
          {onSelect ? (
            <button type="button" className={styles.link} onClick={() => onSelect(movie.id)}>
              {movie.title}
            </button>
          ) : (
            movie.title
          )}
        </h3>
        <span className={styles.year}>{movie.releaseYear}</span>
      </div>
      <p className={styles.genres}>
        <GenreList genres={movie.genres} onSelect={onGenreSelect} />
      </p>
    </article>
  )
}
