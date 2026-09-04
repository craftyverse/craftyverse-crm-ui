import { type CreateInstitutionFormValues } from '@/features/Institutions/components/CreateInstitutionForm/CreateInstitutionForm'
import { DigitalIdentitySection } from '@/features/Institutions/components/CreateInstitutionForm/components/DigitalIdentitySection/DigitalIdentitySection'
import { fireEvent, renderWithProviders, screen, waitFor } from '@/test'
import { useForm, useWatch } from 'react-hook-form'
import { describe, expect, it } from 'vitest'

const DigitalIdentityHarness = () => {
  const { control } = useForm<CreateInstitutionFormValues>({
    defaultValues: { website: '', domain: '' },
  })
  const [website, domain] = useWatch({ control, name: ['website', 'domain'] })

  return (
    <>
      <DigitalIdentitySection control={control} />
      <output data-testid='digital-identity-values'>
        {website}|{domain}
      </output>
    </>
  )
}

describe('DigitalIdentitySection', () => {
  it('renders its optional website and domain fields', () => {
    renderWithProviders(<DigitalIdentityHarness />)

    expect(screen.getByText('Digital Identity')).toBeInTheDocument()
    expect(screen.getByText('Optional')).toBeInTheDocument()
    expect(screen.getByText('Website URL and email domain for SSO and staff invitations.')).toBeInTheDocument()
    expect(screen.getByLabelText('Website')).toHaveAttribute('placeholder', 'https://youruniversity.edu.au')
    expect(screen.getByLabelText('Institution Email Domain')).toHaveAttribute('placeholder', 'youruniversity.edu.au')
  })

  it('updates the controlled website and domain values', () => {
    renderWithProviders(<DigitalIdentityHarness />)

    fireEvent.change(screen.getByLabelText('Website'), { target: { value: 'https://example.edu.au' } })
    fireEvent.change(screen.getByLabelText('Institution Email Domain'), { target: { value: 'example.edu.au' } })

    expect(screen.getByTestId('digital-identity-values')).toHaveTextContent('https://example.edu.au|example.edu.au')
  })

  it('can collapse and expand its fields', async () => {
    renderWithProviders(<DigitalIdentityHarness />)

    fireEvent.click(screen.getByText('Digital Identity'))
    await waitFor(() => expect(screen.queryByLabelText('Website')).not.toBeInTheDocument())

    fireEvent.click(screen.getByText('Digital Identity'))
    expect(await screen.findByLabelText('Website')).toBeInTheDocument()
  })
})
