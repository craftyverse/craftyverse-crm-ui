import styles from '@/components/elements/CrmAvatar/CrmAvatar.module.scss'
import { User } from 'lucide-react'

import clsx from 'clsx'

interface CrmAvatarProps {
  profileHref?: string
  initials?: string
  size?: 'default' | 'small'
}

export const CrmAvatar: React.FC<CrmAvatarProps> = ({ profileHref, initials, size = 'default' }) => {
  const renderContent = () => {
    if (profileHref) {
      return <img src={profileHref} alt='profile picture' />
    }

    if (initials) {
      return <span>{initials}</span>
    }

    return (
      <span role='img' aria-label='Default profile avatar'>
        <User size={20} color='var(--color-greyscale-0)' className={styles.profileIcon} />
      </span>
    )
  }

  return <div className={clsx(styles.avatar, styles[size])}>{renderContent()}</div>
}
