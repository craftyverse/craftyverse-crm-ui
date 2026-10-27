import { CrmSearchInput } from '@/components/controls/CrmSearchInput/CrmSearchInput'
import styles from '@/features/Units/components/UnitToolbar/UnitToolbar.module.scss'

interface UnitToolbarProps {
  onSearch: (value: string) => void
}

export const UnitToolbar: React.FC<UnitToolbarProps> = ({ onSearch }) => {
  return (
    <div className={styles.wrapper}>
      <CrmSearchInput aria-label='Search units' placeholder='Search by name or code' onSearch={onSearch} />
    </div>
  )
}
