import { Container } from '@/components/Container'
import { ResultsCount } from '@/components/ResultsCount'
import { SortSelector } from '@/components/SortSelector'
import type { SortBy } from '@/types/sort'
import styles from './ResultsBar.module.css'

interface ResultsBarProps {
  count: number
  sortBy: SortBy
  onSortChange: (value: SortBy) => void
}

export function ResultsBar({ count, sortBy, onSortChange }: ResultsBarProps) {
  return (
    <div className={styles.bar}>
      <Container>
        <div className={styles.content}>
          <ResultsCount count={count} />
          <SortSelector value={sortBy} onChange={onSortChange} />
        </div>
      </Container>
    </div>
  )
}
