import styles from './ResultsCount.module.css'

interface ResultsCountProps {
  count: number
}

export function ResultsCount({ count }: ResultsCountProps) {
  return (
    <p className={styles.count}>
      <strong>{count}</strong> {count === 1 ? 'movie' : 'movies'} found
    </p>
  )
}
