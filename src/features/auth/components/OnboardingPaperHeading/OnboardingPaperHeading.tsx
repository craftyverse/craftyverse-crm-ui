import { CrmIcon } from '@/components/elements'
import styles from '@/features/auth/components/OnboardingPaperHeading/OnboardingPaperHeading.module.scss'
import type { IconName } from '@/IconName'
import React from 'react'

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
      <CrmIcon name='arrow-left' size={'medium'} color='#a0aec0' />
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
        <CrmIcon name={icon} size='xlarge' color='var(--color-primary-400)' />
      </div>
      <div className={styles.contents}>
        <h4>{title}</h4>
        <p>{description}</p>
        <p className={styles.subHeading}>{subDescription}</p>
      </div>
    </div>
  )
}
