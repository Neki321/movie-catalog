import { useId, useState } from 'react'
import type { FormEvent } from 'react'
import { SearchByToggle } from '@/components/SearchByToggle'
import type { SearchBy } from '@/types/search'
import styles from './SearchForm.module.css'

interface SearchFormProps {
  initialQuery?: string
  searchBy: SearchBy
  onSearchByChange: (value: SearchBy) => void
  onSubmit: (query: string) => void
}

export function SearchForm({
  initialQuery = '',
  searchBy,
  onSearchByChange,
  onSubmit,
}: SearchFormProps) {
  const [query, setQuery] = useState(initialQuery)
  const inputId = useId()

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    onSubmit(query.trim())
  }

  return (
    <section className={styles.search}>
      <h1 className={styles.title}>Find your movie</h1>
      <form role="search" className={styles.form} onSubmit={handleSubmit}>
        <label htmlFor={inputId} className={styles.visuallyHidden}>
          Search movies
        </label>
        <input
          id={inputId}
          type="search"
          className={styles.input}
          placeholder="What do you want to watch?"
          value={query}
          onChange={(event) => setQuery(event.target.value)}
        />
        <div className={styles.controls}>
          <SearchByToggle value={searchBy} onChange={onSearchByChange} />
          <button type="submit" className={styles.submit}>
            Search
          </button>
        </div>
      </form>
    </section>
  )
}
