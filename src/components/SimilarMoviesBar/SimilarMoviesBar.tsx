import { Toolbar } from '@/components/Toolbar'
import styles from './SimilarMoviesBar.module.css'

interface SimilarMoviesBarProps {
  title: string
}

export function SimilarMoviesBar({ title }: SimilarMoviesBarProps) {
  return (
    <Toolbar>
      <p className={styles.text}>
        Films similar to <strong>{title}</strong>
      </p>
    </Toolbar>
  )
}
