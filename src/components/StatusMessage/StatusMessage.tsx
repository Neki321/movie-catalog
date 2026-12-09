import type { ReactNode } from 'react'
import styles from './StatusMessage.module.css'

interface StatusMessageProps {
  children: ReactNode
  isError?: boolean
}

export function StatusMessage({ children, isError = false }: StatusMessageProps) {
  return (
    <p
      className={`${styles.message} ${isError ? styles.error : ''}`}
      role={isError ? 'alert' : 'status'}
    >
      {children}
    </p>
  )
}
