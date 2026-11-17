import styles from '@/components/elements/CrmBadge/CrmBadge.module.scss'
import clsx from 'clsx'
import type { IconName } from 'lucide-react/dynamic'
import { DynamicIcon } from 'lucide-react/dynamic'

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
      {icon && <DynamicIcon name={icon} size={16} color='var(--color-primary-400)' />}
      <span className={styles.badgeLabel}>{label}</span>
    </div>
  )
}
