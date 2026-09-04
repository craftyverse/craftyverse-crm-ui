import { CreateInstitutionPage } from '@/features/Institutions/pages/CreateInstitutionPage/CreateInstitutionPage'
import { fireEvent, renderWithProviders, screen, waitFor } from '@/test'
import { Route, Routes } from 'react-router'
import { beforeEach, describe, expect, it, vi } from 'vitest'

const { createInstitution, unwrap } = vi.hoisted(() => {
  const unwrap = vi.fn().mockResolvedValue(undefined)
  const createInstitution = vi.fn().mockReturnValue({ unwrap })

  return { createInstitution, unwrap }
})

vi.mock('@/store/api/institution.api', async (importOriginal) => {
  const original = await importOriginal<typeof import('@/store/api/institution.api')>()

  return {
    ...original,
    useCreateInstituttionMutation: () => [createInstitution],
  }
})

const formValues = {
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
  status: 'draft',
} as const

vi.mock('@/features/Institutions/components/CreateInstitutionForm/CreateInstitutionForm', () => ({
  CreateInstitutionForm: ({ onSubmit }: { onSubmit: (values: typeof formValues) => Promise<void> }) => (
    <button
      type='button'
      onClick={() => {
        void onSubmit(formValues).catch(() => undefined)
      }}
    >
      Submit institution
    </button>
  ),
}))

const renderPage = () =>
  renderWithProviders(
    <Routes>
      <Route element={<CreateInstitutionPage />} path='/' />
      <Route element={<div>Faculty setup</div>} path='/institution-onboarding/faculty' />
    </Routes>,
  )

describe('CreateInstitutionPage', () => {
  beforeEach(() => {
    createInstitution.mockClear()
    unwrap.mockReset().mockResolvedValue(undefined)
  })

  it('renders the page introduction', () => {
    renderPage()

    expect(screen.getByRole('heading', { name: 'Create Institution' })).toBeInTheDocument()
    expect(screen.getByText(/Start by creating your institution's profile/)).toBeInTheDocument()
  })

  it('creates the institution and navigates to faculty setup', async () => {
    renderPage()

    fireEvent.click(screen.getByRole('button', { name: 'Submit institution' }))

    await waitFor(() => expect(screen.getByText('Faculty setup')).toBeInTheDocument())
    expect(createInstitution).toHaveBeenCalledWith(formValues)
    expect(unwrap).toHaveBeenCalledOnce()
  })

  it('does not navigate when institution creation fails', async () => {
    unwrap.mockRejectedValueOnce(new Error('Request failed'))
    renderPage()

    fireEvent.click(screen.getByRole('button', { name: 'Submit institution' }))

    await waitFor(() => expect(unwrap).toHaveBeenCalledOnce())
    expect(screen.queryByText('Faculty setup')).not.toBeInTheDocument()
  })
})
