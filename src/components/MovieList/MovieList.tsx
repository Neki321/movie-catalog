import { MovieCard } from '@/components/MovieCard'
import type { Movie } from '@/types/movie'
import styles from './MovieList.module.css'

interface MovieListProps {
  movies: Movie[]
  onSelect?: (id: number) => void
}

export function MovieList({ movies, onSelect }: MovieListProps) {
  return (
    <ul className={styles.list}>
      {movies.map((movie) => (
        <li key={movie.id}>
          <MovieCard movie={movie} onSelect={onSelect} />
        </li>
      ))}
    </ul>
  )
}
