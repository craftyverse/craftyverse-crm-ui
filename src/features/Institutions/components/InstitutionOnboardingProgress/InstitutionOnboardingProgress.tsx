import { CrmIcon } from '@/components/elements'
import styles from '@/features/Institutions/components/InstitutionOnboardingProgress/InstitutionOnboardingProgress.module.scss'
import clsx from 'clsx'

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
  isCompleted?: boolean
}

export const InstitutionOnboardingBadge: React.FC<InstitutionOnboardingBadgeProps> = ({
  title,
  subtitle,
  isActive,
  isCompleted = false,
}) => {
  return (
    <div className={clsx(styles.badgeContainer, { [styles.activeBadge]: isActive })}>
      {isCompleted ? (
        <div className={styles.completedStepIcon} role='img' aria-label='Completed'>
          <CrmIcon name='check' color='var(--color-greyscale-0)' stroke='currentColor' size={'medium'} />
        </div>
      ) : !isActive ? (
        <div className={styles.uncheckedChecker} />
      ) : (
        <div className={styles.activeStepIcon}>
          <CrmIcon name='pencil-filled' color='var(--color-greyscale-0)' stroke='currentColor' size={'medium'} />
        </div>
      )}
      <div className={styles.badgeContents}>
        <span
          className={clsx(styles.badgeTitle, {
            [styles.activeBadgeTitle]: isActive,
            [styles.completedBadgeTitle]: isCompleted,
          })}
        >
          {title}
        </span>
        <span
          className={clsx(styles.badgeSubtitle, {
            [styles.activeBadgeSubtitle]: isActive,
            [styles.completedBadgeSubtitle]: isCompleted,
          })}
        >
          {subtitle}
        </span>
      </div>
    </div>
  )
}

interface InstitutionOnboardingProgressProps {
  activeStep: InstitutionOnboardingStep
}

export const InstitutionOnboardingProgress: React.FC<InstitutionOnboardingProgressProps> = ({ activeStep }) => {
  const activeStepIndex = institutionOnboardingSteps.findIndex((step) => step.id === activeStep)

  return (
    <div className={styles.progressContainer}>
      <div className={styles.title}>
        <span>{'getting started'.toLocaleUpperCase()}</span>
      </div>
      <div className={styles.contents}>
        {institutionOnboardingSteps.map((step, index) => {
          return (
            <InstitutionOnboardingBadge
              key={step.id}
              isActive={step.id === activeStep}
              isCompleted={index < activeStepIndex}
              title={step.title}
              subtitle={step.subtitle}
            />
          )
        })}
      </div>
    </div>
  )
}
