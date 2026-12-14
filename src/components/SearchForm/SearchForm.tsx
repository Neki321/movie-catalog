import { useEffect, useId, useState } from 'react'
import type { FormEvent } from 'react'
import { GenreSelect } from '@/components/GenreSelect'
import { SearchByToggle } from '@/components/SearchByToggle'
import { useDebounce } from '@/hooks/useDebounce'
import type { SearchBy } from '@/types/search'
import styles from './SearchForm.module.css'

// "." and ".." in an address mean folders, so /search/. opens the wrong page
const DOT_SEGMENTS = ['.', '..']

interface SearchFormProps {
  initialQuery?: string
  searchBy: SearchBy
  onSearchByChange: (value: SearchBy) => void
  onSubmit: (query: string) => void
  onLiveSearch?: (query: string) => void
  genres?: string[]
  onGenreSelect?: (genre: string) => void
}

export function SearchForm({
  initialQuery = '',
  searchBy,
  onSearchByChange,
  onSubmit,
  onLiveSearch,
  genres = [],
  onGenreSelect,
}: SearchFormProps) {
  const [input, setInput] = useState({ text: initialQuery })
  const [previousQuery, setPreviousQuery] = useState(initialQuery)
  const debouncedInput = useDebounce(input, 500)
  const inputId = useId()

  if (initialQuery !== previousQuery) {
    setPreviousQuery(initialQuery)
    // keeps a trailing space while the user is still typing the next word
    if (initialQuery !== input.text.trim()) setInput({ text: initialQuery })
  }

  useEffect(() => {
    const value = input.text.trim()

    // every keystroke makes a new object, so the two match only after a pause
    if (debouncedInput !== input || value === initialQuery || DOT_SEGMENTS.includes(value)) return

    onLiveSearch?.(value)
  }, [debouncedInput, input, initialQuery, onLiveSearch])

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const value = input.text.trim()

    if (!DOT_SEGMENTS.includes(value)) onSubmit(value)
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
          value={input.text}
          onChange={(event) => setInput({ text: event.target.value })}
        />
        {searchBy === 'genre' && genres.length > 0 && onGenreSelect && (
          <GenreSelect genres={genres} value={initialQuery} onSelect={onGenreSelect} />
        )}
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
