import { CrmProfile } from '@/components/elements/CrmProfile/CrmProfile'
import styles from '@/components/elements/CrmTopNav/CrmTopNav.module.scss'
import type { CrmType } from '@craftyverse/types'
import React from 'react'

interface CrmTopBarProps {
  title: string
  subtitle?: string
  messageCount?: number
  notificationCount?: number
  user: CrmType.common.CurrentUser
}

export const CrmTopNav: React.FC<CrmTopBarProps> = ({ title, subtitle, user }) => {
  return (
    <div className={styles.container}>
      <div className={styles.titleContainer}>
        <h5>{title}</h5>
        <span className={styles.subtitle}>{subtitle}</span>
      </div>
      <CrmProfile firstName={user.firstName} lastName={user.lastName} role={user.role} />
    </div>
  )
}
