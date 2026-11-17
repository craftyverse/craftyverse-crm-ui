import styles from '@/features/Auth/components/OnboardingPaperHeading/OnboardingPaperHeading.module.scss'
import type { IconName } from 'lucide-react/dynamic'
import { DynamicIcon } from 'lucide-react/dynamic'
import { ArrowLeft } from 'lucide-react'

interface OnboardingPaperHeadingProps {
  description: string
  subDescription?: string
  icon: IconName
  onBackClick?: () => void
  title: string
}

interface TopCtaProps {
  onClick: () => void
}

export const TopCta: React.FC<TopCtaProps> = ({ onClick }) => {
  return (
    <div className={styles.topCtaContainer} onClick={onClick}>
      <ArrowLeft size={20} color='#a0aec0' />
      <span>Back</span>
    </div>
  )
}

export const OnboardingPaperHeading: React.FC<OnboardingPaperHeadingProps> = ({
  description,
  subDescription,
  icon,
  onBackClick,
  title,
}) => {
  return (
    <div className={styles.container}>
      {onBackClick && <TopCta onClick={onBackClick} />}
      <div className={styles.iconWrapper}>
        <DynamicIcon name={icon} size={28} color='var(--color-primary-400)' />
      </div>
      <div className={styles.contents}>
        <h4>{title}</h4>
        <p>{description}</p>
        <p className={styles.subHeading}>{subDescription}</p>
      </div>
    </div>
  )
}
