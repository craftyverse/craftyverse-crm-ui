import styles from '@/components/elements/CrmBadge/CrmBadge.module.scss'
import { CrmIcon } from '@/components/elements/CrmIcon'
import type { IconName } from '@/IconName'
import clsx from 'clsx'

interface CrmBadgeProps {
  icon?: IconName
  label: string
  /** Background treatment. @default 'light' */
  variant?: 'light' | 'dark'
  /** Reduces padding and icon spacing. @default false */
  compact?: boolean
}

export const CrmBadge: React.FC<CrmBadgeProps> = ({ icon, label, variant = 'light', compact = false }) => {
  return (
    <div className={clsx(styles.container, { [styles.dark]: variant === 'dark', [styles.compact]: compact })}>
      {icon && <CrmIcon name={icon} size={'small'} color='var(--color-primary-400)' />}
      <span className={styles.badgeLabel}>{label}</span>
    </div>
  )
}
