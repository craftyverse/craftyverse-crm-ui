import type { CreateInstitutionOnboardingFormValues } from '@/features/InstitutionOnboarding/pages/CreateInstitutionOnboardingPage/Components/CreateInstitutionOnboardingForm/CreateInstitutionOnboardingForm'
import { InstitutionOnboardingLocationSection } from '@/features/InstitutionOnboarding/pages/CreateInstitutionOnboardingPage/Components/InstitutionOnboardingLocationSection/InstitutionOnboardingLocationSection'
import { fireEvent, renderWithProviders, screen, waitFor } from '@/test'
import { useForm } from 'react-hook-form'
import { describe, expect, it, vi } from 'vitest'

const Harness = ({ onSubmit }: { onSubmit: (values: CreateInstitutionOnboardingFormValues) => void }) => {
  const { control, handleSubmit } = useForm<CreateInstitutionOnboardingFormValues>({
    defaultValues: { location: { country: '', state: '', city: '', timezone: '' } },
  })
  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)}>
      <InstitutionOnboardingLocationSection control={control} />
      <button type='submit'>Save</button>
    </form>
  )
}

describe('InstitutionOnboardingLocationSection', () => {
  it('requires country, state, city, and timezone', async () => {
    const onSubmit = vi.fn()
    renderWithProviders(<Harness onSubmit={onSubmit} />)
    fireEvent.click(screen.getByRole('button', { name: 'Save' }))
    for (const message of [
      'Please select your country',
      'Please select a state',
      'Please enter your city',
      'Please select your timezone',
    ]) {
      await screen.findByText(message)
    }
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('submits location values rather than dropdown labels', async () => {
    const onSubmit = vi.fn()
    renderWithProviders(<Harness onSubmit={onSubmit} />)
    for (const [placeholder, option] of [
      ['Your country', 'Australia'],
      ['Your state', 'Victoria'],
      ['Your timezone', '(UTC+10:00) Melbourne — AEST/AEDT'],
    ]) {
      fireEvent.click(screen.getByRole('button', { name: placeholder }))
      fireEvent.click(screen.getByText(option))
    }
    fireEvent.change(screen.getByRole('textbox', { name: 'City' }), { target: { value: 'Melbourne' } })
    fireEvent.click(screen.getByRole('button', { name: 'Save' }))
    await waitFor(() =>
      expect(onSubmit).toHaveBeenCalledWith(
        expect.objectContaining({
          location: { country: 'australia', state: 'VIC', city: 'Melbourne', timezone: 'Australia/Melbourne' },
        }),
        expect.anything(),
      ),
    )
  })
})
