import { CrmIcon } from '@/components/elements'
import styles from '@/features/Institutions/components/CreateInstitutionForm/components/InstitutionTypeSelector/InstitutionTypeSelector.module.scss'
import type { IconName } from '@/IconName'
import clsx from 'clsx'

interface InstitutionTypeSelectorProps {
  icon: IconName
  title: string
  subtitle: string
  isSelected: boolean
  onSelect: () => void
}

export const InstitutionTypeSelector: React.FC<InstitutionTypeSelectorProps> = ({
  icon,
  title,
  subtitle,
  isSelected,
  onSelect,
}) => {
  return (
    <div className={clsx(styles.container, { [styles.active]: isSelected })} onClick={onSelect}>
      <div className={clsx(styles.icon, { [styles.activeIcon]: isSelected })}>
        <CrmIcon color='currentColor' name={icon} />
      </div>
      <span className={clsx(styles.title, { [styles.activeTitle]: isSelected })}>{title}</span>
      <span className={styles.subtitle}>{subtitle}</span>
    </div>
  )
}
