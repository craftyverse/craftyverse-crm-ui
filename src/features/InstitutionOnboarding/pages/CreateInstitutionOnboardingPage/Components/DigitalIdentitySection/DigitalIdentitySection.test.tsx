import type { CreateInstitutionOnboardingFormValues } from '@/features/InstitutionOnboarding/pages/CreateInstitutionOnboardingPage/Components/CreateInstitutionOnboardingForm/CreateInstitutionOnboardingForm'
import { DigitalIdentitySection } from '@/features/InstitutionOnboarding/pages/CreateInstitutionOnboardingPage/Components/DigitalIdentitySection/DigitalIdentitySection'
import { fireEvent, renderWithProviders, screen, waitFor } from '@/test'
import { useForm } from 'react-hook-form'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const Harness = ({ onSubmit }: { onSubmit: (values: CreateInstitutionOnboardingFormValues) => void }) => {
  const { control, handleSubmit } = useForm<CreateInstitutionOnboardingFormValues>({
    defaultValues: { website: '', domain: '' },
  })
  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)}>
      <DigitalIdentitySection control={control} />
      <button type='submit'>Save</button>
    </form>
  )
}

describe('DigitalIdentitySection', () => {
  beforeEach(() => vi.spyOn(window, 'scrollTo').mockImplementation(() => {}))
  afterEach(() => vi.restoreAllMocks())

  it('allows both optional fields to remain empty', async () => {
    const onSubmit = vi.fn()
    renderWithProviders(<Harness onSubmit={onSubmit} />)
    fireEvent.click(screen.getByRole('button', { name: 'Save' }))
    await waitFor(() =>
      expect(onSubmit).toHaveBeenCalledWith(expect.objectContaining({ website: '', domain: '' }), expect.anything()),
    )
  })

  it('preserves entered values when the section is collapsed and reopened', async () => {
    const onSubmit = vi.fn()
    renderWithProviders(<Harness onSubmit={onSubmit} />)
    fireEvent.change(screen.getByRole('textbox', { name: 'Website' }), { target: { value: 'https://learning.edu.au' } })
    fireEvent.change(screen.getByRole('textbox', { name: 'Institution Email Domain' }), {
      target: { value: 'learning.edu.au' },
    })
    fireEvent.click(screen.getByText('Digital Identity'))
    await waitFor(() => expect(screen.queryByRole('textbox', { name: 'Website' })).not.toBeInTheDocument())
    fireEvent.click(screen.getByText('Digital Identity'))
    expect(await screen.findByRole('textbox', { name: 'Website' })).toHaveValue('https://learning.edu.au')
    expect(screen.getByRole('textbox', { name: 'Institution Email Domain' })).toHaveValue('learning.edu.au')
    fireEvent.click(screen.getByRole('button', { name: 'Save' }))
    await waitFor(() =>
      expect(onSubmit).toHaveBeenCalledWith(
        expect.objectContaining({ website: 'https://learning.edu.au', domain: 'learning.edu.au' }),
        expect.anything(),
      ),
    )
  })
})
