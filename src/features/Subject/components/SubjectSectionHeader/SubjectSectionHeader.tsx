import styles from '@/features/Subject/components/SubjectSectionHeader/SubjectSectionHeader.module.scss'
import type { ReactNode } from 'react'

export interface SubjectSectionHeaderProps {
  children: ReactNode
}

export const SubjectSectionHeader = ({ children }: SubjectSectionHeaderProps) => {
  return <div className={styles.header}>{children}</div>
}

export const SubjectSection = ({ children }: SubjectSectionHeaderProps) => {
  return <div className={styles.wrapper}>{children}</div>
}
