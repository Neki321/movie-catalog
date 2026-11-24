import type { ReactNode } from 'react'
import { Container } from '@/components/Container'
import { Footer } from '@/components/Footer'
import { Header } from '@/components/Header'
import styles from './Layout.module.css'

interface LayoutProps {
  /** Content rendered inside the header, under the logo (e.g. the search form). */
  hero?: ReactNode
  /** Full-width bar between the header and the main content (e.g. results count and sorting). */
  toolbar?: ReactNode
  children: ReactNode
}

export function Layout({ hero, toolbar, children }: LayoutProps) {
  return (
    <div className={styles.layout}>
      <Header>{hero}</Header>
      {toolbar}
      <main className={styles.main}>
        <Container>{children}</Container>
      </main>
      <Footer />
    </div>
  )
}
