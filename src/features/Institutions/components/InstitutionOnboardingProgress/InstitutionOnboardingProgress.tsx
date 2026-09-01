import { CrmIcon } from '@/components/elements'
import styles from '@/features/Institutions/components/InstitutionOnboardingProgress/InstitutionOnboardingProgress.module.scss'
import clsx from 'clsx'
import React from 'react'

export type InstitutionOnboardingStep = 'basic-details' | 'create-faculties' | 'review'

const institutionOnboardingSteps: Array<{
  id: InstitutionOnboardingStep
  title: string
  subtitle: string
}> = [
  {
    id: 'basic-details',
    title: 'Institution Details',
    subtitle: 'Create the institution profile.',
  },
  {
    id: 'create-faculties',
    title: 'Add Faculties',
    subtitle: 'Define the academic faculties and departments.',
  },
  {
    id: 'review',
    title: 'Review',
    subtitle: 'Verify all details before finalising',
  },
]

interface InstitutionOnboardingBadgeProps {
  title: string
  subtitle: string
  isActive: boolean
}

export const InstitutionOnboardingBadge: React.FC<InstitutionOnboardingBadgeProps> = ({
  title,
  subtitle,
  isActive,
}) => {
  return (
    <div className={clsx(styles.badgeContainer, { [styles.activeBadge]: isActive })}>
      {!isActive ? (
        <div className={styles.uncheckedChecker} />
      ) : (
        <div className={styles.activeStepIcon}>
          <CrmIcon name='pencil-filled' color='var(--color-greyscale-0)' stroke='currentColor' size={'medium'} />
        </div>
      )}
      <div className={styles.badgeContents}>
        <span className={clsx(styles.badgeTitle, { [styles.activeBadgeTitle]: isActive })}>{title}</span>
        <span className={clsx(styles.badgeSubtitle, { [styles.activeBadgeSubtitle]: isActive })}>{subtitle}</span>
      </div>
    </div>
  )
}

interface InstitutionOnboardingProgressProps {
  activeStep: InstitutionOnboardingStep
}

export const InstitutionOnboardingProgress: React.FC<InstitutionOnboardingProgressProps> = ({ activeStep }) => {
  return (
    <div className={styles.progressContainer}>
      <div className={styles.title}>
        <span>{'getting started'.toLocaleUpperCase()}</span>
      </div>
      <div className={styles.contents}>
        {institutionOnboardingSteps.map((step) => {
          return (
            <InstitutionOnboardingBadge
              key={step.id}
              isActive={step.id === activeStep}
              title={step.title}
              subtitle={step.subtitle}
            />
          )
        })}
      </div>
    </div>
  )
}
