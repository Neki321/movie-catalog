import tmdbLogo from '@/assets/tmdb-logo.svg'
import { Container } from '@/components/Container'
import { Logo } from '@/components/Logo'
import styles from './Footer.module.css'

export function Footer() {
  return (
    <footer className={styles.footer}>
      <Container>
        <Logo />
        <div className={styles.attribution}>
          <img className={styles.tmdbLogo} src={tmdbLogo} alt="TMDB logo" />
          <p className={styles.text}>
            This product uses the{' '}
            <a href="https://www.themoviedb.org/" target="_blank" rel="noreferrer">
              TMDB
            </a>{' '}
            API but is not endorsed or certified by TMDB.
          </p>
        </div>
      </Container>
    </footer>
  )
}
