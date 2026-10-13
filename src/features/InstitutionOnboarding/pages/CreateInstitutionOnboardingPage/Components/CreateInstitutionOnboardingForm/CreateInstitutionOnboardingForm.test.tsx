import { CreateInstitutionOnboardingForm } from '@/features/InstitutionOnboarding/pages/CreateInstitutionOnboardingPage/Components/CreateInstitutionOnboardingForm/CreateInstitutionOnboardingForm'
import { act, fireEvent, renderWithProviders, screen, waitFor } from '@/test'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const fillRequiredFields = () => {
  fireEvent.change(screen.getByRole('textbox', { name: 'Institution Name' }), { target: { value: 'Learning Centre' } })
  fireEvent.change(screen.getByRole('textbox', { name: 'City' }), { target: { value: 'Sydney' } })
  for (const [placeholder, option] of [
    ['Your country', 'Australia'],
    ['Your state', 'New South Wales'],
    ['Your timezone', '(UTC+10:00) Sydney — AEST/AEDT'],
  ]) {
    fireEvent.click(screen.getByRole('button', { name: placeholder }))
    fireEvent.click(screen.getByText(option))
  }
}

describe('CreateInstitutionOnboardingForm', () => {
  beforeEach(() => vi.spyOn(window, 'scrollTo').mockImplementation(() => {}))
  afterEach(() => vi.restoreAllMocks())
  it('validates required fields without submitting', async () => {
    const onSubmit = vi.fn()
    renderWithProviders(<CreateInstitutionOnboardingForm onSubmit={onSubmit} />)
    fireEvent.submit(screen.getByRole('button', { name: 'Create Institution' }).closest('form')!)
    for (const message of [
      'Please enter your institution name',
      'Please select your country',
      'Please select a state',
      'Please enter your city',
      'Please select your timezone',
    ]) {
      await screen.findByText(message)
    }
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('shows an externally supplied submission error', () => {
    renderWithProviders(<CreateInstitutionOnboardingForm onSubmit={vi.fn()} errorMsg='Institution already exists' />)
    expect(screen.getByText('Institution already exists')).toBeInTheDocument()
  })

  it('prevents duplicate submissions while creation is pending', async () => {
    let resolveSubmission!: () => void
    const pending = new Promise<void>((resolve) => {
      resolveSubmission = resolve
    })
    const onSubmit = vi.fn(() => pending)
    renderWithProviders(<CreateInstitutionOnboardingForm onSubmit={onSubmit} />)
    fillRequiredFields()
    const button = screen.getByRole('button', { name: 'Create Institution' })
    fireEvent.click(button)
    await waitFor(() => expect(onSubmit).toHaveBeenCalledOnce())
    expect(button).toBeDisabled()
    fireEvent.click(button)
    expect(onSubmit).toHaveBeenCalledOnce()
    await act(async () => {
      resolveSubmission()
      await pending
    })
    expect(onSubmit).toHaveBeenCalledOnce()
  })
})
