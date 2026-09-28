import { CrmIcon } from '@/components/elements'
import { CrmStatusBadge, type CrmStatusBadgeType } from '@/components/elements/CrmStatusBadge/CrmStatusBadge'
import styles from '@/features/InstitutionDashboard/components/InstitutionSwitcherRow/InstitutionSwitcherRow.module.scss'
import { capitalise } from '@/utils/capitalise/capitalise'

type Location = {
  state?: string
  city?: string
}

interface InstitutionSwitcherRowProps {
  logo?: string
  name?: string
  type?: string
  location?: Location
  status?: CrmStatusBadgeType
  isActive: boolean
  onClick?: () => void
}

export const InstitutionSwitcherRow: React.FC<InstitutionSwitcherRowProps> = ({
  logo,
  name,
  type,
  location,
  status,
  isActive,
  onClick,
}) => {
  return (
    <div className={styles.container} onClick={onClick}>
      {logo ? (
        <img src={logo} alt={`${name} logo`} className={styles.logo} />
      ) : (
        <div className={styles.headingIcon}>
          <CrmIcon name='graduation-cap' color='var(--color-primary-400)' />
        </div>
      )}
      <div className={styles.content}>
        <span className={styles.institutionName}>{name}</span>
        <div className={styles.institutionInfo}>
          <span>{capitalise(type ?? '')}</span>
          <span>&middot;</span>
          <span>
            {location?.city}, {location?.state}
          </span>
        </div>
      </div>
      <CrmStatusBadge status={status || ''} type={status ?? 'draft'} isActive={isActive} />{' '}
    </div>
  )
}
