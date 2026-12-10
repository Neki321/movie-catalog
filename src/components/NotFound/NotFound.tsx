import { Link } from 'react-router'
import { Layout } from '@/components/Layout'
import styles from './NotFound.module.css'

export function NotFound() {
  return (
    <Layout>
      <div className={styles.notFound}>
        <h1 className={styles.title}>Page not found</h1>
        <p className={styles.text}>There is no page at this address.</p>
        <Link to="/" className={styles.link}>
          Back to search
        </Link>
      </div>
    </Layout>
  )
}
