import { CrmIcon } from '@/components'
import styles from '@/features/Units/pages/CreateUnitPage/components/FacultySwitcher/FacultySwitcher.module.scss'

interface FacultySwitcherProps {
  currentFacultyName?: string
  institutionName?: string
}

// TODO: Add faculty switcher later
export const FacultySwitcher: React.FC<FacultySwitcherProps> = ({ currentFacultyName, institutionName }) => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.iconWrapper}>
        <CrmIcon name='book' size='medium' color='var(--color-primary-400)' />
      </div>
      <div className={styles.heading}>
        <span className={styles.institutionName}>{institutionName?.toUpperCase()}</span>
        <span className={styles.facultyName}>{currentFacultyName}</span>
      </div>
    </div>
  )
}
