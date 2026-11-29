import { Toolbar } from '@/components/Toolbar'
import styles from './SimilarMoviesBar.module.css'

interface SimilarMoviesBarProps {
  genre: string
}

export function SimilarMoviesBar({ genre }: SimilarMoviesBarProps) {
  return (
    <Toolbar>
      <p className={styles.text}>
        More films by <strong>{genre}</strong> genre
      </p>
    </Toolbar>
  )
}
