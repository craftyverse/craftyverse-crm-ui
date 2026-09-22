import type { IconName } from '@/IconName'
import { CrmIcon } from '@/components/elements'
import { CrmPill } from '@/components/elements/CrmPill/CrmPill'
import styles from '@/features/InstitutionOnboarding/pages/CreateFacultiesPage/components/FacultyRow/FacultyRow.module.scss'

interface FacultyRowProps {
  icon: IconName
  name: string
  code: string
  description: string
  onEdit: () => void
  onDelete?: () => void
}

const FacultyCodePill: React.FC<{ code: string }> = ({ code }) => {
  return <CrmPill title={code} type={'alert'} />
}

export const FacultyRow: React.FC<FacultyRowProps> = ({ icon, name, code, description, onEdit, onDelete }) => {
  return (
    <div className={styles.container}>
      <div className={styles.contents}>
        <div className={styles.iconContainer}>
          <CrmIcon name={icon ?? 'landmark'} size={'medium'} color='var(--color-info-700)' />
        </div>
        <div className={styles.contentInfo}>
          <div className={styles.contentHeading}>
            <p className={styles.facultyName}>{name}</p>
            <FacultyCodePill code={code} />
          </div>

          <p className={styles.facultyDescription}>{description}</p>
        </div>
      </div>
      <div className={styles.actions}>
        <CrmIcon
          name='pencil'
          size='medium'
          onClick={onEdit}
          color='var(--color-greyscale-600)'
          className={styles.actionBtn}
        />
        <CrmIcon
          name='trash'
          size='medium'
          onClick={onDelete}
          color='var(--color-danger-400)'
          className={styles.actionBtn}
        />
      </div>
    </div>
  )
}
