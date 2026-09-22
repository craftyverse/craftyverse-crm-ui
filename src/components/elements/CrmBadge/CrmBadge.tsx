import styles from '@/components/elements/CrmBadge/CrmBadge.module.scss'
import { CrmIcon } from '@/components/elements/CrmIcon'
import type { IconName } from '@/IconName'

interface CrmBadgeProps {
  icon: IconName
  label: string
}

export const CrmBadge: React.FC<CrmBadgeProps> = ({ icon, label }) => {
  return (
    <div className={styles.container}>
      <CrmIcon name={icon} size={'small'} color='var(--color-primary-400)' />
      <span className={styles.badgeLabel}>{label}</span>
    </div>
  )
}
