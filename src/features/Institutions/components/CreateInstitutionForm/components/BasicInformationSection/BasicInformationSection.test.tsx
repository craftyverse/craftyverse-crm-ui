import { type CreateInstitutionFormValues } from '@/features/Institutions/components/CreateInstitutionForm/CreateInstitutionForm'
import { BasicInformationSection } from '@/features/Institutions/components/CreateInstitutionForm/components/BasicInformationSection/BasicInformationSection'
import styles from '@/features/Institutions/components/CreateInstitutionForm/components/BasicInformationSection/BasicInformationSection.module.scss'
import selectorStyles from '@/features/Institutions/components/CreateInstitutionForm/components/InstitutionTypeSelector/InstitutionTypeSelector.module.scss'
import { fireEvent, renderWithProviders, screen } from '@/test'
import { useForm, useWatch } from 'react-hook-form'
import { describe, expect, it } from 'vitest'

const BasicInformationHarness = () => {
  const { control } = useForm<CreateInstitutionFormValues>({
    defaultValues: { name: '', type: 'school' },
  })
  const institutionType = useWatch({ control, name: 'type' })

  return (
    <>
      <BasicInformationSection control={control} />
      <output data-testid='institution-type'>{institutionType}</output>
    </>
  )
}

describe('BasicInformationSection', () => {
  it('renders the institution fields and default type selection', () => {
    const { container } = renderWithProviders(<BasicInformationHarness />)

    expect(screen.getByText('Basic Information')).toBeInTheDocument()
    expect(screen.getByLabelText('Institution Name')).toHaveAttribute('placeholder', 'e.g. University of Sydney')
    expect(screen.getByText('Institution Type')).toBeInTheDocument()
    expect(screen.getByText('School').closest(`.${selectorStyles.container}`)).toHaveClass(selectorStyles.active)
    expect(screen.getByText('University').closest(`.${selectorStyles.container}`)).not.toHaveClass(
      selectorStyles.active,
    )
    expect(screen.getByText('TAFE')).toBeInTheDocument()
    expect(screen.getByText('Corporate')).toBeInTheDocument()
    expect(container.querySelector(`.${styles.typeSelectorWrapper}`)).toBeInTheDocument()
    expect(container.querySelector(`.${styles.typeSelectorContainer}`)).toBeInTheDocument()
  })

  it('updates the controlled institution type', () => {
    renderWithProviders(<BasicInformationHarness />)

    fireEvent.click(screen.getByText('University'))

    expect(screen.getByTestId('institution-type')).toHaveTextContent('university')
    expect(screen.getByText('University').closest(`.${selectorStyles.container}`)).toHaveClass(selectorStyles.active)
    expect(screen.getByText('School').closest(`.${selectorStyles.container}`)).not.toHaveClass(selectorStyles.active)
  })
})
