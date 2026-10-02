import { CreateInstitutionOnboardingPage } from '@/features/InstitutionOnboarding/pages/CreateInstitutionOnboardingPage'
import { fireEvent, mockCurrentUser, renderWithProviders, screen, waitFor } from '@/test'
import { Route, Routes } from 'react-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const { createInstitutionOnboarding, unwrap } = vi.hoisted(() => {
  const unwrap = vi.fn()
  return { createInstitutionOnboarding: vi.fn(() => ({ unwrap })), unwrap }
})

const { uploadDocument, unwrapUpload } = vi.hoisted(() => {
  const unwrapUpload = vi.fn()
  return { uploadDocument: vi.fn(() => ({ unwrap: unwrapUpload })), unwrapUpload }
})

vi.mock('@/store/api/document-uploader/document-uploader.api', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/store/api/document-uploader/document-uploader.api')>()),
  useUploadDocumentMutation: () => [uploadDocument, { isLoading: false }],
}))

vi.mock('@/store/api/institution-onboarding/institution-onboarding.api', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/store/api/institution-onboarding/institution-onboarding.api')>()),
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

const uploadedLogoUrl = 'https://assets.example.com/logos/institution.png'

const renderPage = () =>
  renderWithProviders(
    <Routes>
      <Route path='/' element={<CreateInstitutionOnboardingPage />} />
      <Route path='/institution-onboarding/faculties/institution-1' element={<div>Faculty setup</div>} />
    </Routes>,
    { preloadedState: { user: { currentUser: mockCurrentUser } } },
  )

const uploadLogo = (container: HTMLElement) => {
  const file = new File(['logo'], 'institution.png', { type: 'image/png' })
  const input = container.querySelector('input[type="file"]')
  expect(input).not.toBeNull()
  fireEvent.change(input!, { target: { files: [file] } })
  return file
}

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
    vi.stubEnv('VITE_DOCUMENT_UPLOAD_BUCKET_NAME', 'institution-assets')
    createInstitutionOnboarding.mockClear()
    unwrap.mockReset().mockResolvedValue({ id: 'institution-1' })
    uploadDocument.mockClear()
    unwrapUpload.mockReset().mockResolvedValue({ url: uploadedLogoUrl })
  })

  afterEach(() => vi.unstubAllEnvs())

  it('includes the uploaded logo URL when creating the institution', async () => {
    const { container } = renderPage()
    fillRequiredFields()
    const file = uploadLogo(container)

    expect(await screen.findByRole('img', { name: 'institution.png' })).toHaveAttribute('src', uploadedLogoUrl)
    expect(uploadDocument).toHaveBeenCalledExactlyOnceWith({
      file,
      folderPath: 'logos',
      bucketName: 'institution-assets',
      userEmail: mockCurrentUser.email,
    })
    expect(createInstitutionOnboarding).not.toHaveBeenCalled()
    submit()

    await screen.findByText('Faculty setup')
    expect(createInstitutionOnboarding).toHaveBeenCalledExactlyOnceWith({
      ...institutionOnboardingFormValues,
      logoAssetId: uploadedLogoUrl,
    })
  })

  it('keeps the uploaded logo when institution creation fails and is retried', async () => {
    unwrap.mockRejectedValueOnce(new Error('Network unavailable'))
    const { container } = renderPage()
    fillRequiredFields()
    uploadLogo(container)
    await screen.findByRole('img', { name: 'institution.png' })
    submit()

    await screen.findByText('Request failed')
    expect(screen.getByRole('img', { name: 'institution.png' })).toHaveAttribute('src', uploadedLogoUrl)
    await waitFor(() => expect(screen.getByRole('button', { name: 'Create Institution' })).toBeEnabled())
    submit()

    await screen.findByText('Faculty setup')
    expect(uploadDocument).toHaveBeenCalledOnce()
    expect(createInstitutionOnboarding).toHaveBeenCalledTimes(2)
    expect(createInstitutionOnboarding).toHaveBeenNthCalledWith(2, {
      ...institutionOnboardingFormValues,
      logoAssetId: uploadedLogoUrl,
    })
  })

  it('allows creation without a logo after an optional upload fails', async () => {
    unwrapUpload.mockRejectedValueOnce({ status: 500, data: { message: 'Logo upload failed' } })
    const { container } = renderPage()
    fillRequiredFields()
    uploadLogo(container)

    await screen.findByText('Logo upload failed')
    expect(screen.queryByRole('img', { name: 'institution.png' })).not.toBeInTheDocument()
    expect(createInstitutionOnboarding).not.toHaveBeenCalled()
    submit()

    await screen.findByText('Faculty setup')
    expect(createInstitutionOnboarding).toHaveBeenCalledExactlyOnceWith(institutionOnboardingFormValues)
  })

  it('includes the selected institution type and optional digital identity', async () => {
    renderPage()
    fillRequiredFields()
    fireEvent.click(screen.getByText('University'))
    fireEvent.change(screen.getByRole('textbox', { name: 'Website' }), {
      target: { value: 'https://learning.edu.au' },
    })
    fireEvent.change(screen.getByRole('textbox', { name: 'Institution Email Domain' }), {
      target: { value: 'learning.edu.au' },
    })
    submit()

    await screen.findByText('Faculty setup')
    expect(createInstitutionOnboarding).toHaveBeenCalledExactlyOnceWith({
      ...institutionOnboardingFormValues,
      type: 'university',
      website: 'https://learning.edu.au',
      domain: 'learning.edu.au',
    })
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
