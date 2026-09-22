import { CreateInstitutionOnboardingPage } from '@/features/InstitutionOnboarding/pages/CreateInstitutionOnboardingPage'
import { fireEvent, renderWithProviders, screen, waitFor } from '@/test'
import { Route, Routes } from 'react-router'
import { beforeEach, describe, expect, it, vi } from 'vitest'

const { createInstitutionOnboarding, unwrap } = vi.hoisted(() => {
  const unwrap = vi.fn()
  return { createInstitutionOnboarding: vi.fn(() => ({ unwrap })), unwrap }
})

vi.mock('@/store/api/institution-onboarding.api', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/store/api/institution-onboarding.api')>()),
  useCreateInstitutionMutation: () => [createInstitutionOnboarding],
}))

const institutionOnboardingFormValues = {
  name: 'Sydney Learning Centre',
  type: 'school',
  location: {
    addressLine1: '',
    addressLine2: '',
    city: 'Sydney',
    state: 'NSW',
    country: 'australia',
    timezone: 'Australia/Sydney',
  },
  website: '',
  domain: '',
  logoAssetId: '',
  brandImageAssetId: '',
  primaryBrandColor: '',
  secondaryBrandColor: '',
  status: 'faculty_setup_required',
} as const

const renderPage = () =>
  renderWithProviders(
    <Routes>
      <Route path='/' element={<CreateInstitutionOnboardingPage />} />
      <Route path='/institution-onboarding/faculties/institution-1' element={<div>Faculty setup</div>} />
    </Routes>,
  )

const fillRequiredFields = () => {
  fireEvent.change(screen.getByRole('textbox', { name: 'Institution Name' }), {
    target: { value: 'Sydney Learning Centre' },
  })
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

const submit = () => fireEvent.click(screen.getByRole('button', { name: 'Create Institution' }))

describe('CreateInstitutionOnboardingPage', () => {
  beforeEach(() => {
    createInstitutionOnboarding.mockClear()
    unwrap.mockReset().mockResolvedValue({ id: 'institution-1' })
  })

  it('submits faculty_setup_required and continues to faculty setup', async () => {
    renderPage()
    fillRequiredFields()
    submit()

    await screen.findByText('Faculty setup')
    expect(createInstitutionOnboarding).toHaveBeenCalledOnce()
    expect(createInstitutionOnboarding).toHaveBeenCalledWith(institutionOnboardingFormValues)
    expect(unwrap).toHaveBeenCalledOnce()
  })

  it('does not create an institution or advance when required location selections are missing', async () => {
    renderPage()
    fireEvent.change(screen.getByRole('textbox', { name: 'Institution Name' }), {
      target: { value: 'Sydney Learning Centre' },
    })
    fireEvent.change(screen.getByRole('textbox', { name: 'City' }), { target: { value: 'Sydney' } })
    submit()

    await screen.findByText('Please select your country')
    expect(createInstitutionOnboarding).not.toHaveBeenCalled()
    expect(screen.queryByText('Faculty setup')).not.toBeInTheDocument()
  })

  it('preserves the form and onboarding status when retrying a failed creation', async () => {
    unwrap.mockRejectedValueOnce(new Error('Network unavailable'))
    renderPage()
    fillRequiredFields()
    submit()

    await screen.findByText('Request failed')
    expect(unwrap).toHaveBeenCalledOnce()
    expect(screen.queryByText('Faculty setup')).not.toBeInTheDocument()
    expect(screen.getByRole('textbox', { name: 'Institution Name' })).toHaveValue('Sydney Learning Centre')
    await waitFor(() => expect(screen.getByRole('button', { name: 'Create Institution' })).toBeEnabled())
    submit()

    await screen.findByText('Faculty setup')
    expect(createInstitutionOnboarding).toHaveBeenCalledTimes(2)
    expect(createInstitutionOnboarding).toHaveBeenNthCalledWith(
      2,
      expect.objectContaining({
        name: 'Sydney Learning Centre',
        status: 'faculty_setup_required',
      }),
    )
  })
})
