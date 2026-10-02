import styles from '@/components/elements/CrmTile/CrmTile.module.scss'
import type { ReactNode } from 'react'

interface CrmTileProps {
  header: ReactNode
  children: ReactNode
  footer: ReactNode
}

export const CrmTile: React.FC<CrmTileProps> = ({ header, children, footer }) => {
  return (
    <div className={styles.container}>
      <section>{header}</section>
      <section className={styles.body}>{children}</section>
      <section>{footer}</section>
    </div>
  )
}
