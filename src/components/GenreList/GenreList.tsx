import { Fragment } from 'react'
import styles from './GenreList.module.css'

interface GenreListProps {
  genres: string[]
  onSelect?: (genre: string) => void
}

export function GenreList({ genres, onSelect }: GenreListProps) {
  if (!onSelect) return genres.join(' & ')

  return genres.map((genre, index) => (
    <Fragment key={genre}>
      {index > 0 && ' & '}
      <button type="button" className={styles.genre} onClick={() => onSelect(genre)}>
        {genre}
      </button>
    </Fragment>
  ))
}
