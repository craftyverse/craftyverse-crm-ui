import styles from '@/features/InstitutionOnboarding/pages/CreateInstitutionOnboardingPage/Components/InstitutionOnboardingTypeSelector/InstitutionOnboardingTypeSelector.module.scss'
import clsx from 'clsx'
import type { IconName } from 'lucide-react/dynamic'
import { DynamicIcon } from 'lucide-react/dynamic'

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
        <DynamicIcon size={20} color='currentColor' name={icon} />
      </div>
      <span className={clsx(styles.title, { [styles.activeTitle]: isSelected })}>{title}</span>
      <span className={styles.subtitle}>{subtitle}</span>
    </div>
  )
}
