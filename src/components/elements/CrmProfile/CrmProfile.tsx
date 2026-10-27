import { CrmAvatar } from '@/components/elements/CrmAvatar/CrmAvatar'
import styles from '@/components/elements/CrmProfile/CrmProfile.module.scss'
import type { CrmType } from '@craftyverse/types'
import clsx from 'clsx'

interface CrmProfileProps {
  profileHref?: string
  firstName?: string
  lastName?: string
  role?: CrmType.common.CurrentUser['role']
  size?: 'default' | 'small'
}

const roleLabels: Record<string, string> = {
  student: 'Student',
  teacher: 'Teacher',
  'platform-admin': 'Platform Admin',
}

export const CrmProfile: React.FC<CrmProfileProps> = ({ profileHref, firstName, lastName, role, size = 'default' }) => {
  const displayRole = role ? roleLabels[role] : undefined
  const name = [firstName?.trim(), lastName?.trim()].filter(Boolean).join(' ')
  const initials = [firstName, lastName].map((part) => part?.trim().charAt(0).toUpperCase() ?? '').join('')
  return (
    <div className={clsx(styles.container, styles[size])}>
      <div title={name || 'Unknown user'}>
        <CrmAvatar profileHref={profileHref} initials={initials} size={size} />
      </div>
      <div className={styles.profileContents}>
        <p className={styles.profileName}>{name || 'Unknown user'}</p>
        {displayRole && <p>{displayRole}</p>}
      </div>
    </div>
  )
}
