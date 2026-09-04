import dropdownStyles from '@/components/controls/CrmDropdownInput/CrmDropdownInput.module.scss'
import type { CreateInstitutionFormValues } from '@/features/Institutions/components/CreateInstitutionForm/CreateInstitutionForm'
import { InstitutionLocationSection } from '@/features/Institutions/components/CreateInstitutionForm/components/InstitutionLocationSection/InstitutionLocationSection'
import styles from '@/features/Institutions/components/CreateInstitutionForm/components/InstitutionLocationSection/InstitutionLocationSection.module.scss'
import { fireEvent, renderWithProviders, screen, within } from '@/test'
import { useForm, useWatch } from 'react-hook-form'
import { describe, expect, it } from 'vitest'

const LocationHarness = () => {
  const { control } = useForm<CreateInstitutionFormValues>({
    defaultValues: {
      location: {
        addressLine1: '',
        addressLine2: '',
        city: '',
        country: '',
        state: '',
        timezone: '',
      },
    },
  })
  const location = useWatch({ control, name: 'location' })

  return (
    <>
      <InstitutionLocationSection control={control} />
      <output data-testid='location-value'>{JSON.stringify(location)}</output>
    </>
  )
}

const selectOption = (triggerName: RegExp, optionLabel: string) => {
  const trigger = screen.getByRole('button', { name: triggerName })
  const dropdown = trigger.closest(`.${dropdownStyles.wrapper}`) as HTMLElement

  fireEvent.click(trigger)
  const option = within(dropdown)
    .getAllByText(optionLabel)
    .find((element) => element.classList.contains(dropdownStyles.optionContianer))

  fireEvent.click(option as HTMLElement)
}

describe('InstitutionLocationSection', () => {
  it('renders the required country, state, city, and timezone fields', () => {
    const { container } = renderWithProviders(<LocationHarness />)

    expect(screen.getByText('Location')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Your country/ })).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Your state/ })).toBeInTheDocument()
    expect(screen.getByLabelText('City')).toHaveAttribute('placeholder', 'Your city')
    expect(screen.getByRole('button', { name: /Your timezone/ })).toBeInTheDocument()
    expect(screen.getByText('Country').parentElement).toHaveTextContent('*')
    expect(screen.getByText('State / Province').parentElement).toHaveTextContent('*')
    expect(screen.getByText('City').closest('div')?.parentElement).toHaveTextContent('*')
    expect(screen.getByText('Timezone').parentElement).toHaveTextContent('*')
    expect(container.querySelector(`.${styles.locationContainer}`)).toBeInTheDocument()
  })

  it('updates all React Hook Form location values', () => {
    renderWithProviders(<LocationHarness />)

    selectOption(/Your country/, 'Australia')
    selectOption(/Your state/, 'New South Wales')
    fireEvent.change(screen.getByLabelText('City'), { target: { value: 'Sydney' } })
    selectOption(/Your timezone/, '(UTC+10:00) Sydney — AEST/AEDT')

    expect(screen.getByTestId('location-value')).toHaveTextContent('"country":"australia"')
    expect(screen.getByTestId('location-value')).toHaveTextContent('"state":"NSW"')
    expect(screen.getByTestId('location-value')).toHaveTextContent('"city":"Sydney"')
    expect(screen.getByTestId('location-value')).toHaveTextContent('"timezone":"Australia/Sydney"')
  })
})
