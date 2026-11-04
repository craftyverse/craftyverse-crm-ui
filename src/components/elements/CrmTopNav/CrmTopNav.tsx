import { CrmProfile } from '@/components/elements/CrmProfile'
import styles from '@/components/elements/CrmTopNav/CrmTopNav.module.scss'
import type { CrmType } from '@craftyverse/types'
import type { ReactNode } from 'react'

interface CrmTopBarProps {
  title?: string
  subtitle?: string
  messageCount?: number
  notificationCount?: number
  user: CrmType.common.CurrentUser
  trailingContent?: ReactNode
}

export const CrmTopNav: React.FC<CrmTopBarProps> = ({ title, subtitle, user, trailingContent }) => {
  return (
    <div className={styles.container}>
      <div className={styles.titleContainer}>
        {title && <h5>{title}</h5>}
        {subtitle && <span className={styles.subtitle}>{subtitle}</span>}
      </div>
      <div className={styles.userContainer}>
        {trailingContent}
        <div className={styles.divider} aria-hidden='true' />
        <CrmProfile firstName={user.firstName} lastName={user.lastName} role={user.role} />
      </div>
    </div>
  )
}
