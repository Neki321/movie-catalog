import { MovieCard } from '@/components/MovieCard'
import type { Movie } from '@/types/movie'
import styles from './MovieList.module.css'

interface MovieListProps {
  movies: Movie[]
  onSelect?: (id: number) => void
  onGenreSelect?: (genre: string) => void
}

export function MovieList({ movies, onSelect, onGenreSelect }: MovieListProps) {
  return (
    <ul className={styles.list}>
      {movies.map((movie) => (
        <li key={movie.id}>
          <MovieCard movie={movie} onSelect={onSelect} onGenreSelect={onGenreSelect} />
        </li>
      ))}
    </ul>
  )
}
