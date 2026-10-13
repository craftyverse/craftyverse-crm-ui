import { BasicInformationSection } from '@/features/InstitutionOnboarding/pages/CreateInstitutionOnboardingPage/Components/BasicInformationSection/BasicInformationSection'
import type { CreateInstitutionOnboardingFormValues } from '@/features/InstitutionOnboarding/pages/CreateInstitutionOnboardingPage/Components/CreateInstitutionOnboardingForm/CreateInstitutionOnboardingForm'
import { fireEvent, renderWithProviders, screen, waitFor } from '@/test'
import { useForm } from 'react-hook-form'
import { describe, expect, it, vi } from 'vitest'

const Harness = ({ onSubmit }: { onSubmit: (values: CreateInstitutionOnboardingFormValues) => void }) => {
  const { control, handleSubmit } = useForm<CreateInstitutionOnboardingFormValues>({
    defaultValues: { name: '', type: 'school' },
  })
  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)}>
      <BasicInformationSection control={control} />
      <button type='submit'>Save</button>
    </form>
  )
}

describe('BasicInformationSection', () => {
  it('requires an institution name', async () => {
    const onSubmit = vi.fn()
    renderWithProviders(<Harness onSubmit={onSubmit} />)
    fireEvent.click(screen.getByRole('button', { name: 'Save' }))
    await screen.findByText('Please enter your institution name')
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it.each([
    ['University', 'university'],
    ['TAFE', 'vocational'],
    ['Corporate', 'corporate'],
    ['School', 'school'],
  ])('saves the name and %s type', async (label, type) => {
    const onSubmit = vi.fn()
    renderWithProviders(<Harness onSubmit={onSubmit} />)
    fireEvent.change(screen.getByRole('textbox', { name: 'Institution Name' }), {
      target: { value: 'Learning Centre' },
    })
    fireEvent.click(screen.getByText(label))
    fireEvent.click(screen.getByRole('button', { name: 'Save' }))
    await waitFor(() =>
      expect(onSubmit).toHaveBeenCalledWith(
        expect.objectContaining({ name: 'Learning Centre', type }),
        expect.anything(),
      ),
    )
  })
})
