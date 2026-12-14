import styles from './GenreSelect.module.css'

interface GenreSelectProps {
  genres: string[]
  value: string
  onSelect: (genre: string) => void
}

export function GenreSelect({ genres, value, onSelect }: GenreSelectProps) {
  const selected = genres.find((genre) => genre.toLowerCase() === value.toLowerCase())

  return (
    <select
      aria-label="Genre list"
      className={styles.select}
      value={selected ?? ''}
      onChange={(event) => onSelect(event.target.value)}
    >
      <option value="">No genre</option>
      {genres.map((genre) => (
        <option key={genre} value={genre}>
          {genre}
        </option>
      ))}
    </select>
  )
}
