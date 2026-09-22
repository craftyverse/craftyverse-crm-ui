import { CrmIcon } from '@/components/elements'
import type { IconName } from '@/IconName'
import clsx from 'clsx'
import styles from './InstitutionOnboardingTypeSelector.module.scss'

interface InstitutionOnboardingTypeSelectorProps {
  icon: IconName
  title: string
  subtitle: string
  isSelected: boolean
  onSelect: () => void
}

export const InstitutionOnboardingTypeSelector: React.FC<InstitutionOnboardingTypeSelectorProps> = ({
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
