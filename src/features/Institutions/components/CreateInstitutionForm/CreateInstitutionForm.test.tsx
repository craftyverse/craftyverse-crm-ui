import dropdownStyles from '@/components/controls/CrmDropdownInput/CrmDropdownInput.module.scss'
import {
  CreateInstitutionForm,
  type CreateInstitutionFormValues,
} from '@/features/Institutions/components/CreateInstitutionForm/CreateInstitutionForm'
import { fireEvent, renderWithProviders, screen, waitFor, within } from '@/test'
import { describe, expect, it, vi } from 'vitest'

const submitForm = () => {
  fireEvent.submit(screen.getByLabelText('Institution Name').closest('form') as HTMLFormElement)
}

const enterInstitutionName = (name = 'Sydney Learning Centre') => {
  fireEvent.change(screen.getByLabelText('Institution Name'), { target: { value: name } })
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

const completeRequiredFields = () => {
  enterInstitutionName()
  selectOption(/Your country/, 'Australia')
  selectOption(/Your state/, 'New South Wales')
  fireEvent.change(screen.getByLabelText('City'), { target: { value: 'Sydney' } })
  selectOption(/Your timezone/, '(UTC+10:00) Sydney — AEST/AEDT')
}

describe('CreateInstitutionForm', () => {
  it('composes the basic-information, location, and digital-identity sections', () => {
    renderWithProviders(<CreateInstitutionForm onSubmit={vi.fn()} />)

    expect(screen.getByText('Basic Information')).toBeInTheDocument()
    expect(screen.getByText('Location')).toBeInTheDocument()
    expect(screen.getByLabelText('Institution Name')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /Your country/ })).toBeInTheDocument()
    expect(screen.getByText('Digital Identity')).toBeInTheDocument()
    expect(screen.getByLabelText('Website')).toBeInTheDocument()
    expect(screen.getByLabelText('Institution Email Domain')).toBeInTheDocument()
  })

  it('validates the required institution name', async () => {
    const onSubmit = vi.fn()
    renderWithProviders(<CreateInstitutionForm onSubmit={onSubmit} />)

    submitForm()

    expect(await screen.findByText('Please enter your institution name')).toBeInTheDocument()
    expect(screen.getByText('Please select your country')).toBeInTheDocument()
    expect(screen.getByText('Please select a state')).toBeInTheDocument()
    expect(screen.getByText('Please enter your city')).toBeInTheDocument()
    expect(screen.getByText('Please select your timezone')).toBeInTheDocument()
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('submits the completed form values', async () => {
    const onSubmit = vi.fn().mockResolvedValue(undefined)
    renderWithProviders(<CreateInstitutionForm onSubmit={onSubmit} />)

    completeRequiredFields()
    submitForm()

    const expectedValues: CreateInstitutionFormValues = {
      brandImageAssetId: '',
      domain: '',
      location: {
        addressLine1: '',
        addressLine2: '',
        city: 'Sydney',
        country: 'australia',
        state: 'NSW',
        timezone: 'Australia/Sydney',
      },
      logoAssetId: '',
      name: 'Sydney Learning Centre',
      primaryBrandColor: '',
      secondaryBrandColor: '',
      status: 'draft',
      type: 'school',
      website: '',
    }

    await waitFor(() => expect(onSubmit).toHaveBeenCalledWith(expectedValues))
  })

  it('shows a loader while the create request is pending', async () => {
    let resolveSubmit!: () => void
    const onSubmit = vi.fn(
      () =>
        new Promise<void>((resolve) => {
          resolveSubmit = resolve
        }),
    )
    renderWithProviders(<CreateInstitutionForm onSubmit={onSubmit} />)

    completeRequiredFields()
    submitForm()

    expect(await screen.findByRole('progressbar', { name: 'Loading' })).toBeInTheDocument()

    resolveSubmit()

    await waitFor(() => expect(screen.queryByRole('progressbar', { name: 'Loading' })).not.toBeInTheDocument())
  })

  it('renders an externally supplied submission error', () => {
    renderWithProviders(<CreateInstitutionForm errorMsg='The institution could not be created' onSubmit={vi.fn()} />)

    expect(screen.getByRole('alert')).toHaveTextContent('The institution could not be created')
  })

  it('renders a submission error when the request fails', async () => {
    const onSubmit = vi.fn().mockRejectedValue(new Error('Network unavailable'))
    renderWithProviders(<CreateInstitutionForm onSubmit={onSubmit} />)

    completeRequiredFields()
    submitForm()

    expect(await screen.findByText('Request failed')).toBeInTheDocument()
  })
})
