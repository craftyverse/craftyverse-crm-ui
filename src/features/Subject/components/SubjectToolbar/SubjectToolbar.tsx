import { CrmSearchInput } from '@/components/controls/CrmSearchInput/CrmSearchInput'
import styles from '@/features/Subject/components/SubjectToolbar/SubjectToolbar.module.scss'

interface SubjectToolbarProps {
  onSearch: (value: string) => void
}

export const SubjectToolbar: React.FC<SubjectToolbarProps> = ({ onSearch }) => {
  return (
    <div className={styles.wrapper}>
      <CrmSearchInput aria-label='Search units' placeholder='Search by name or code' onSearch={onSearch} />
    </div>
  )
}
