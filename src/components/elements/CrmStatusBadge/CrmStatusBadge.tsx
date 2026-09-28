import styles from '@/components/elements/CrmStatusBadge/CrmStatusBadge.module.scss'
import type { CommonTypes } from '@craftyverse/types'
import clsx from 'clsx'

export type CrmStatusBadgeType = CommonTypes.InstitutionStatus

interface CrmStatusBadgeProps {
  status: string
  type: CrmStatusBadgeType
  isActive: boolean
}

export const CrmStatusBadge: React.FC<CrmStatusBadgeProps> = ({ status, type, isActive }) => {
  return (
    <div
      className={clsx(styles.container, {
        [styles.success]: type === 'approved' || type === 'active',
        [styles.draft]: type === 'draft' || type === 'pending_review' || type === 'faculty_setup_required',
        [styles.cancelled]: type === 'cancelled' || type === 'rejected',
      })}
    >
      {isActive && <span className={styles.activeDot} aria-label='Active institution' />}
      {status.split('_').join(' ').toLocaleUpperCase()}
    </div>
  )
}
