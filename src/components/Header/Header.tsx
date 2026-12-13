import type { ReactNode } from 'react'
import { Container } from '@/components/Container'
import { Logo } from '@/components/Logo'
import styles from './Header.module.css'

interface HeaderProps {
  children?: ReactNode
}

export function Header({ children }: HeaderProps) {
  return (
    <header className={styles.header}>
      <Container>
        <div className={styles.top}>
          <Logo />
        </div>
        {children}
      </Container>
    </header>
  )
}
