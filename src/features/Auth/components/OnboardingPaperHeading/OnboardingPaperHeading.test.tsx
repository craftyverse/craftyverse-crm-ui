import { OnboardingPaperHeading } from '@/features/Auth/components/OnboardingPaperHeading/OnboardingPaperHeading'
import { fireEvent, renderWithProviders, screen } from '@/test'
import { describe, expect, it, vi } from 'vitest'

describe('OnboardingPaperHeading', () => {
  it('renders the title and descriptions', () => {
    renderWithProviders(
      <OnboardingPaperHeading
        description='Please enter your details to sign in to your account.'
        icon='email-primary'
        subDescription='Use your work email'
        title='Welcome back'
      />,
    )

    expect(screen.getByRole('heading', { name: 'Welcome back' })).toBeInTheDocument()
    expect(screen.getByText('Please enter your details to sign in to your account.')).toBeInTheDocument()
    expect(screen.getByText('Use your work email')).toBeInTheDocument()
  })

  it('shows a back control when onBackClick is provided', () => {
    const onBackClick = vi.fn()

    renderWithProviders(
      <OnboardingPaperHeading
        description='Enter your details'
        icon='email-primary'
        onBackClick={onBackClick}
        title='Welcome back'
      />,
    )

    fireEvent.click(screen.getByText('Back'))

    expect(onBackClick).toHaveBeenCalledOnce()
  })
})
