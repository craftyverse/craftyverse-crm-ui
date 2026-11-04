import { CrmIcon } from '@/components'
import styles from '@/features/Subject/pages/SubjectCreatePage/components/SubjectFacultySwitcher/SubjectFacultySwitcher.module.scss'

interface SubjectFacultySwitcherProps {
  currentFacultyName?: string
  institutionName?: string
}

// TODO: Add faculty switcher later
export const SubjectFacultySwitcher: React.FC<SubjectFacultySwitcherProps> = ({
  currentFacultyName,
  institutionName,
}) => {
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
