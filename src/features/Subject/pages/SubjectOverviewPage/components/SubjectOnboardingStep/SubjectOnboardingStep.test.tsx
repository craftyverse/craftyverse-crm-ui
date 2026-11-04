import { renderWithProviders, screen, within } from '@/test'
import { fireEvent } from '@testing-library/react'
import { describe, expect, it, vi } from 'vitest'
import { SubjectOnboardingSteps } from './SubjectOnboardingStep'
import styles from './SubjectOnboardingStep.module.scss'

describe('SubjectOnboardingSteps', () => {
  it('renders completed and recommended steps and invokes their actions', () => {
    const onAction = vi.fn()
    renderWithProviders(
      <SubjectOnboardingSteps
        subjectCode='COMP1001'
        steps={[
          { id: 'done', step: 1, title: 'Create unit', description: 'Unit created', done: true },
          {
            id: 'next',
            step: 2,
            title: 'Upload outline',
            description: 'Add an outline',
            recomended: true,
            cta: <button onClick={onAction}>Upload</button>,
          },
          { id: 'later', step: 3, title: 'Invite team' },
        ]}
      />,
    )

    expect(screen.getByText(/COMP1001 ready for teaching/)).toBeInTheDocument()
    expect(screen.getByRole('progressbar')).toHaveValue(25)
    const doneCard = screen.getByText('Create unit').closest<HTMLDivElement>(`.${styles.cardWrapper}`)!
    expect(within(doneCard).getByText('Done')).toBeInTheDocument()
    expect(within(doneCard).getByText('Create unit')).toHaveClass(styles.strikethrough)
    expect(within(doneCard).getByText('Unit created')).toHaveClass(styles.doneDescription)
    const recommendedCard = screen.getByText('Upload outline').closest<HTMLDivElement>(`.${styles.cardWrapper}`)!
    expect(within(recommendedCard).getByText('Recommended')).toBeInTheDocument()
    expect(within(recommendedCard).getByText('2').parentElement).toHaveClass(styles.recommendedIcon)
    expect(within(recommendedCard).getByText('Add an outline')).toBeInTheDocument()
    const laterCard = screen.getByText('Invite team').closest<HTMLDivElement>(`.${styles.cardWrapper}`)!
    expect(within(laterCard).getByText('3').parentElement).not.toHaveClass(styles.recommendedIcon)
    fireEvent.click(within(recommendedCard).getByRole('button', { name: 'Upload' }))
    expect(onAction).toHaveBeenCalledOnce()
  })
})
