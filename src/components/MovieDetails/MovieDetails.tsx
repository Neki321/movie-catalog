import { GenreList } from '@/components/GenreList'
import { Poster } from '@/components/Poster'
import type { Movie } from '@/types/movie'
import styles from './MovieDetails.module.css'

interface MovieDetailsProps {
  movie: Movie
  onBack: () => void
  onGenreSelect?: (genre: string) => void
}

export function MovieDetails({ movie, onBack, onGenreSelect }: MovieDetailsProps) {
  return (
    <section className={styles.details}>
      <button type="button" className={styles.back} onClick={onBack}>
        ← Back to search
      </button>
      <div className={styles.layout}>
        <div className={styles.poster}>
          <Poster id={movie.id} title={movie.title} url={movie.posterUrl} />
        </div>
        <div className={styles.info}>
          <h1 className={styles.title}>{movie.title}</h1>
          <p className={styles.genres}>
            <GenreList genres={movie.genres} onSelect={onGenreSelect} /> Movies
          </p>
          <p className={styles.facts}>
            <span>{movie.releaseYear}</span>
            {movie.runtime > 0 && <span>{movie.runtime} min</span>}
            <span>★ {movie.rating}</span>
          </p>
          <p className={styles.overview}>{movie.overview}</p>
        </div>
      </div>
    </section>
  )
}
