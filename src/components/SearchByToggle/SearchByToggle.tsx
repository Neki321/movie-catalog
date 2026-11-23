import type { SearchBy } from '@/types/search'
import styles from './SearchByToggle.module.css'

const OPTIONS: { value: SearchBy; label: string }[] = [
  { value: 'title', label: 'Title' },
  { value: 'genre', label: 'Genre' },
]

interface SearchByToggleProps {
  value: SearchBy
  onChange: (value: SearchBy) => void
}

export function SearchByToggle({ value, onChange }: SearchByToggleProps) {
  return (
    <div className={styles.toggle} role="group" aria-label="Search by">
      <span className={styles.label} aria-hidden="true">
        Search by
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
