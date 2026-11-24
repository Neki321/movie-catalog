import type { SortBy } from '@/types/sort'
import styles from './SortSelector.module.css'

const OPTIONS: { value: SortBy; label: string }[] = [
  { value: 'releaseDate', label: 'Release Date' },
  { value: 'rating', label: 'Rating' },
]

interface SortSelectorProps {
  value: SortBy
  onChange: (value: SortBy) => void
}

export function SortSelector({ value, onChange }: SortSelectorProps) {
  return (
    <div className={styles.selector} role="group" aria-label="Sort by">
      <span className={styles.label} aria-hidden="true">
        Sort by
      </span>
      {OPTIONS.map((option) => {
        const isActive = option.value === value
        return (
          <button
            key={option.value}
            type="button"
            aria-pressed={isActive}
            className={`${styles.button} ${isActive ? styles.active : ''}`}
            onClick={() => onChange(option.value)}
          >
            {option.label}
          </button>
        )
      })}
    </div>
  )
}
