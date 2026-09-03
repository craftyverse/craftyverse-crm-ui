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
  const { control } = useForm<FormValues>({
    defaultValues: { institutionType: defaultValue },
  })
  const value = useWatch({ control, name: 'institutionType' })

  return (
    <>
      <CrmFormDropdownInput
        control={control}
        label='Institution type'
        name='institutionType'
        options={options}
        placeholder='Select an institution type'
        rules={{ required: 'Select an institution type' }}
      />
      <output data-testid='form-value'>{value || '(empty)'}</output>
    </>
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
})
