import type { IconName } from 'lucide-react/dynamic'
import { CrmPill } from '@/components/elements'
import styles from '@/features/InstitutionOnboarding/pages/CreateFacultiesPage/components/FacultyRow/FacultyRow.module.scss'
import { DynamicIcon } from 'lucide-react/dynamic'
import { Pencil, Trash2 } from 'lucide-react'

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
          <DynamicIcon name={icon ?? 'landmark'} size={20} color='var(--color-info-700)' />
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
        <Pencil size={20} onClick={onEdit} color='var(--color-greyscale-600)' className={styles.actionBtn} />
        <Trash2 size={20} onClick={onDelete} color='var(--color-danger-400)' className={styles.actionBtn} />
      </div>
    </div>
  )
}
