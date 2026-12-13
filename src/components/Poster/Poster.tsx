import type { CSSProperties } from 'react'
import styles from './Poster.module.css'

interface PosterProps {
  title: string
  /** Used to pick a stable placeholder colour. */
  id: number
  url?: string
}

export function Poster({ title, id, url }: PosterProps) {
  if (url) {
    return <img className={styles.image} src={url} alt={title} loading="lazy" />
  }

  const style = { '--hue': (id * 47) % 360 } as CSSProperties

  return (
    <div className={styles.placeholder} style={style} role="img" aria-label={title}>
      <span aria-hidden="true">{title.charAt(0)}</span>
    </div>
  )
}
