import type { ReactNode } from 'react'
import { Container } from '@/components/Container'
import styles from './Toolbar.module.css'

interface ToolbarProps {
  children: ReactNode
}

export function Toolbar({ children }: ToolbarProps) {
  return (
    <div className={styles.bar}>
      <Container>
        <div className={styles.content}>{children}</div>
      </Container>
    </div>
  )
}
