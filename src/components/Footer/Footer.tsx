import { Container } from '@/components/Container'
import { Logo } from '@/components/Logo'
import styles from './Footer.module.css'

export function Footer() {
  return (
    <footer className={styles.footer}>
      <Container>
        <Logo />
      </Container>
    </footer>
  )
}
