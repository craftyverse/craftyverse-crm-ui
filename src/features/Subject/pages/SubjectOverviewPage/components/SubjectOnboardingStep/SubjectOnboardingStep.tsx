import { CrmIcon } from '@/components'
import { CrmProgressBar } from '@/components/elements/CrmProgressBar/CrmProgressBar'
import styles from '@/features/Subject/pages/SubjectOverviewPage/components/SubjectOnboardingStep/SubjectOnboardingStep.module.scss'
import clsx from 'clsx'
import type { ReactNode } from 'react'

export type SubjectOnboardingStep = {
  id: string
  step: number
  title: string
  description?: string
  cta?: ReactNode
  recomended?: boolean
  done?: boolean
}

interface SubjectOnboardingStepProps {
  subjectCode?: string
  steps: SubjectOnboardingStep[]
}

const SubjectOnboardingStepCard: React.FC<SubjectOnboardingStep> = (props) => {
  return (
    <div className={styles.cardWrapper}>
      <div className={styles.cardHeader}>
        {props.done ? (
          <div className={styles.doneIconWrapper}>
            <CrmIcon name={'check'} color='var(--color-success-900)' size={'medium'} />
          </div>
        ) : (
          <div className={clsx(styles.cardIconWrapper, { [styles.recommendedIcon]: props.recomended })}>
            <span className={clsx(styles.cardStep, { [styles.recommendedStep]: props.recomended })}>{props.step}</span>
          </div>
        )}
        {props.done && <span>Done</span>}
        {props.recomended && <span className={styles.recommendedCard}>Recommended</span>}
      </div>
      <div className={styles.cardContents}>
        <span className={clsx(styles.cardTitle, { [styles.strikethrough]: props.done })}>{props.title}</span>
        <span className={clsx(styles.cardDescription, { [styles.doneDescription]: props.done })}>
          {props.description}
        </span>
        <div className={styles.cardAction}>{props.cta}</div>
      </div>
    </div>
  )
}

export const SubjectOnboardingSteps: React.FC<SubjectOnboardingStepProps> = ({ steps, subjectCode }) => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.header}>
        <div className={styles.headerTitle}>
          <div className={styles.iconWrapper}>
            <CrmIcon name='rocket' color='var(--color-primary-400)' />
          </div>
          <div className={styles.headerText}>
            <span className={styles.title}>Let's set up your subject</span>
            <span className={styles.description}>Four quick steps to get {subjectCode} ready for teaching</span>
          </div>
        </div>
        <div className={styles.progressBarWrapper}>
          <CrmProgressBar
            value={25}
            max={100}
            trackColor='var(--progress-neutral)'
            fillColor='var(--color-primary-400)'
          />
          <span>1 of 4 done</span>
        </div>
      </div>
      <div className={styles.stepsContainer}>
        {steps.map((step) => {
          return <SubjectOnboardingStepCard {...step} />
        })}
      </div>
    </div>
  )
}
