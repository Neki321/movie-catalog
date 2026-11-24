import { Poster } from '@/components/Poster'
import type { Movie } from '@/types/movie'
import styles from './MovieCard.module.css'

interface MovieCardProps {
  movie: Movie
}

export function MovieCard({ movie }: MovieCardProps) {
  return (
    <article className={styles.card}>
      <Poster id={movie.id} title={movie.title} url={movie.posterUrl} />
      <div className={styles.row}>
        <h3 className={styles.title}>{movie.title}</h3>
        <span className={styles.year}>{movie.releaseYear}</span>
      </div>
      <p className={styles.genres}>{movie.genres.join(' & ')}</p>
    </article>
  )
}
