import { OnboardingPaper } from '@/features/auth/components/OnboardingPaper/OnboardingPaper'
import styles from '@/features/auth/components/OnboardingPaper/OnboardingPaper.module.scss'
import { renderWithProviders, screen } from '@/test'
import { describe, expect, it } from 'vitest'

describe('OnboardingPaper', () => {
  it('renders the logo, heading, contents, and optional slots', () => {
    renderWithProviders(
      <OnboardingPaper footer={<span>Need help?</span>} heading={<h2>Welcome back</h2>} topCta={<button>Back</button>}>
        Sign in form
      </OnboardingPaper>,
    )

    expect(screen.getByRole('img', { name: 'Craftyverse' })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Back' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Welcome back' })).toBeInTheDocument()
    expect(screen.getByText('Sign in form')).toBeInTheDocument()
    expect(screen.getByText('Need help?')).toBeInTheDocument()
  })

  it('centers the paper and omits optional slots', () => {
    const { container } = renderWithProviders(
      <OnboardingPaper className='form-contents' mode='center'>
        Sign in form
      </OnboardingPaper>,
    )

    expect(screen.getByText('Sign in form')).toHaveClass(styles.contents, 'form-contents')
    expect(container.querySelector(`.${styles.center}`)).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Back' })).not.toBeInTheDocument()
  })
})
