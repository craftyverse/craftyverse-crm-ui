import { CrmFormDropdownInput } from '@/components/controls/CrmDropdownInput/CrmFormDropdownInput/CrmFormDropdownInput'
import { fireEvent, renderWithProviders, screen, waitFor } from '@/test'
import { useForm, useWatch } from 'react-hook-form'
import { describe, expect, it } from 'vitest'

type FormValues = {
  institutionType: string
}

const options = [
  { label: 'University', value: 'university' },
  { label: 'TAFE', value: 'tafe' },
]

const FormHarness = ({ defaultValue = '' }: { defaultValue?: string }) => {
  const { control, handleSubmit } = useForm<FormValues>({
    defaultValues: { institutionType: defaultValue },
  })
  const value = useWatch({ control, name: 'institutionType' })

  return (
    <form onSubmit={handleSubmit(() => undefined)}>
      <CrmFormDropdownInput
        control={control}
        label='Institution type'
        name='institutionType'
        options={options}
        placeholder='Select an institution type'
        rules={{ required: 'Select an institution type' }}
      />
      <output data-testid='form-value'>{value || '(empty)'}</output>
      <button type='submit'>Submit</button>
    </form>
  )
}

describe('CrmFormDropdownInput', () => {
  it('renders the placeholder for an empty form value and updates React Hook Form after selection', async () => {
    renderWithProviders(<FormHarness />)

    expect(screen.getByText('Select an institution type')).toBeInTheDocument()
    expect(screen.getByTestId('form-value')).toHaveTextContent('(empty)')

    fireEvent.click(screen.getByRole('button', { name: 'Select an institution type' }))
    fireEvent.click(screen.getByText('TAFE'))

    await waitFor(() => expect(screen.getByTestId('form-value')).toHaveTextContent('tafe'))
    expect(screen.getByRole('button', { name: 'TAFE' })).toBeInTheDocument()
  })

  it('renders the option matching the initial React Hook Form value', () => {
    renderWithProviders(<FormHarness defaultValue='university' />)

    expect(screen.getByRole('button', { name: 'University' })).toBeInTheDocument()
    expect(screen.getByTestId('form-value')).toHaveTextContent('university')
  })

  it('renders the custom validation error for an invalid form value', async () => {
    renderWithProviders(<FormHarness />)

    fireEvent.click(screen.getByRole('button', { name: 'Submit' }))

    const error = await screen.findByRole('alert')
    const dropdown = screen.getByRole('button', { name: 'Select an institution type' })

    expect(error).toHaveTextContent('Select an institution type')
    expect(dropdown).toHaveAttribute('aria-invalid', 'true')
    expect(dropdown).toHaveAttribute('aria-describedby', error.id)
  })
})
