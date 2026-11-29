import { ResultsCount } from '@/components/ResultsCount'
import { SortSelector } from '@/components/SortSelector'
import { Toolbar } from '@/components/Toolbar'
import type { SortBy } from '@/types/sort'

interface ResultsBarProps {
  count: number
  sortBy: SortBy
  onSortChange: (value: SortBy) => void
}

export function ResultsBar({ count, sortBy, onSortChange }: ResultsBarProps) {
  return (
    <Toolbar>
      <ResultsCount count={count} />
      <SortSelector value={sortBy} onChange={onSortChange} />
    </Toolbar>
  )
}
