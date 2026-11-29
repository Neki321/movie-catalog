import styles from './ErrorFallback.module.css'

interface ErrorFallbackProps {
  onRetry: () => void
}

export function ErrorFallback({ onRetry }: ErrorFallbackProps) {
  return (
    <div className={styles.fallback} role="alert">
      <h1 className={styles.title}>Something went wrong</h1>
      <p className={styles.text}>An unexpected error occurred. You can try again.</p>
      <button type="button" className={styles.button} onClick={onRetry}>
        Try again
      </button>
    </div>
  )
}
