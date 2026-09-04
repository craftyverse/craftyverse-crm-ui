import { AuthSubmitButton } from '@/features/auth/components/AuthSubmitButton/AuthSubmitButton'
import { renderWithProviders, screen } from '@/test'
import { describe, expect, it } from 'vitest'

describe('AuthSubmitButton', () => {
  it('renders a submit button with the provided label', () => {
    renderWithProviders(<AuthSubmitButton isLoading={false}>Login</AuthSubmitButton>)

    expect(screen.getByRole('button', { name: 'Login' })).toHaveAttribute('type', 'submit')
  })

  it('defaults the label to Continue', () => {
    renderWithProviders(<AuthSubmitButton isLoading={false} />)

    expect(screen.getByRole('button', { name: 'Continue' })).toBeInTheDocument()
  })

  it('shows a loading indicator and disables the button while submitting', () => {
    renderWithProviders(<AuthSubmitButton isLoading>Login</AuthSubmitButton>)

    expect(screen.getByRole('button')).toBeDisabled()
    expect(screen.getByRole('progressbar', { name: 'Loading' })).toBeInTheDocument()
  })
})
