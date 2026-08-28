import styles from '@/components/elements/CrmProfile/CrmProfile.module.scss'
import type { CrmType } from '@craftyverse/types'
import React from 'react'

interface CrmProfileProps {
  profileHref?: string
  firstName: string
  lastName: string
  role: CrmType.common.CurrentUser['role']
}

const roleLabels: Record<string, string> = {
  student: 'Student',
  teacher: 'Teacher',
  'platform-admin': 'Platform Admin',
}

export const CrmProfile: React.FC<CrmProfileProps> = ({ profileHref, firstName, lastName, role }) => {
  const displayRole = roleLabels[role]
  return (
    <div className={styles.container}>
      <div className={styles.profile}>
        {profileHref ? (
          <img src={profileHref} alt='profile picture' />
        ) : (
          <span>
            {firstName.charAt(0).toUpperCase()}
            {lastName.charAt(0).toUpperCase()}
          </span>
        )}
      </div>
      <div className={styles.profileContents}>
        <p className={styles.profileName}>
          {firstName} {lastName}
        </p>
        <p>{displayRole}</p>
      </div>
    </div>
  )
}
