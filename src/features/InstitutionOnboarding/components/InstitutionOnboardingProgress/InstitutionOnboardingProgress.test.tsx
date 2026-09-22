import {
  InstitutionOnboardingBadge,
  InstitutionOnboardingProgress,
  type InstitutionOnboardingStep,
} from '@/features/InstitutionOnboarding/components'
import styles from '@/features/InstitutionOnboarding/components/InstitutionOnboardingProgress/InstitutionOnboardingProgress.module.scss'
import { renderWithProviders, screen } from '@/test'
import { describe, expect, it } from 'vitest'

describe('InstitutionOnboardingBadge', () => {
  it('renders an inactive badge with an unchecked indicator', () => {
    const { container } = renderWithProviders(
      <InstitutionOnboardingBadge isActive={false} subtitle='A helpful subtitle' title='A title' />,
    )

    const badge = screen.getByText('A title').closest(`.${styles.badgeContainer}`)

    expect(badge).not.toHaveClass(styles.activeBadge)
    expect(screen.getByText('A title')).toHaveClass(styles.badgeTitle)
    expect(screen.getByText('A title')).not.toHaveClass(styles.activeBadgeTitle)
    expect(screen.getByText('A helpful subtitle')).toHaveClass(styles.badgeSubtitle)
    expect(screen.getByText('A helpful subtitle')).not.toHaveClass(styles.activeBadgeSubtitle)
    expect(container.querySelector(`.${styles.uncheckedChecker}`)).toBeInTheDocument()
    expect(container.querySelector(`.${styles.activeStepIcon}`)).not.toBeInTheDocument()
  })

  it('renders an active badge with its highlighted styles and edit icon', () => {
    const { container } = renderWithProviders(
      <InstitutionOnboardingBadge isActive subtitle='A helpful subtitle' title='A title' />,
    )

    const badge = screen.getByText('A title').closest(`.${styles.badgeContainer}`)
    const activeIcon = container.querySelector(`.${styles.activeStepIcon}`)

    expect(badge).toHaveClass(styles.activeBadge)
    expect(screen.getByText('A title')).toHaveClass(styles.badgeTitle, styles.activeBadgeTitle)
    expect(screen.getByText('A helpful subtitle')).toHaveClass(styles.badgeSubtitle, styles.activeBadgeSubtitle)
    expect(activeIcon).toBeInTheDocument()
    expect(activeIcon?.querySelector('svg')).toHaveAttribute('width', '20')
    expect(container.querySelector(`.${styles.uncheckedChecker}`)).not.toBeInTheDocument()
  })
})

describe('InstitutionOnboardingProgress', () => {
  const steps: Array<{ activeStep: InstitutionOnboardingStep; activeTitle: string }> = [
    { activeStep: 'basic-details', activeTitle: 'Institution Details' },
    { activeStep: 'create-faculties', activeTitle: 'Add Faculties' },
  ]

  it.each(steps)('highlights $activeStep and renders every onboarding step', ({ activeStep, activeTitle }) => {
    const { container } = renderWithProviders(<InstitutionOnboardingProgress activeStep={activeStep} />)

    expect(screen.getByText('GETTING STARTED')).toBeInTheDocument()
    expect(screen.getByText('Institution Details')).toBeInTheDocument()
    expect(screen.getByText('Create the institution profile.')).toBeInTheDocument()
    expect(screen.getByText('Add Faculties')).toBeInTheDocument()
    expect(screen.getByText('Define the academic faculties and departments.')).toBeInTheDocument()
    expect(screen.queryByText('Review')).not.toBeInTheDocument()
    expect(screen.queryByText('Verify all details before finalising')).not.toBeInTheDocument()
    expect(container.querySelectorAll(`.${styles.badgeContainer}`)).toHaveLength(2)

    expect(screen.getByText(activeTitle)).toHaveClass(styles.activeBadgeTitle)
    expect(container.querySelectorAll(`.${styles.activeBadge}`)).toHaveLength(1)
    const completedCount = steps.findIndex((step) => step.activeStep === activeStep)
    expect(screen.queryAllByRole('img', { name: 'Completed' })).toHaveLength(completedCount)
    expect(container.querySelectorAll(`.${styles.activeStepIcon}`)).toHaveLength(1)
    expect(container.querySelectorAll(`.${styles.completedStepIcon}`)).toHaveLength(completedCount)
    expect(container.querySelectorAll(`.${styles.uncheckedChecker}`)).toHaveLength(steps.length - 1 - completedCount)
  })
})
