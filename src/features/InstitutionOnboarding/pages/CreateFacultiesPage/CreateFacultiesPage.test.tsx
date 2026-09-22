import { CreateFacultiesPage } from '@/features/InstitutionOnboarding/pages/CreateFacultiesPage'
import { fireEvent, mockCurrentUser, renderWithProviders, screen } from '@/test'
import { MemoryRouter, Route, Routes, useLocation, useParams } from 'react-router'
import { describe, expect, it, vi } from 'vitest'

vi.mock('@/store/api/institution-onboarding.api', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/store/api/institution-onboarding.api')>()),
  useListFacultyQuery: () => ({ data: undefined }),
}))

const ConfirmationPage = () => {
  const { institutionId } = useParams()
  const { pathname } = useLocation()

  return (
    <div>
      <h1>Confirm institution</h1>
      <p>{institutionId}</p>
      <output aria-label='Current path'>{pathname}</output>
    </div>
  )
}

describe('CreateFacultiesPage', () => {
  it('returns to institution details when the institution ID is missing', () => {
    renderWithProviders(
      <Routes>
        <Route path='/' element={<CreateFacultiesPage />} />
        <Route path='/institution-onboarding/details' element={<div>Institution details</div>} />
      </Routes>,
    )
    expect(screen.getByText('Institution details')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Add Faculty' })).not.toBeInTheDocument()
  })

  it('renders the faculty section and the create institution action', () => {
    renderWithProviders(
      <MemoryRouter initialEntries={['/institution-onboarding/faculties/institution-1']}>
        <Routes>
          <Route path='/institution-onboarding/faculties/:institutionId' element={<CreateFacultiesPage />} />
        </Routes>
      </MemoryRouter>,
      { withRouter: false, preloadedState: { user: { currentUser: mockCurrentUser } } },
    )

    expect(screen.getByText('Faculties')).toBeInTheDocument()
    expect(screen.getByText('No Faculties yet')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Add Faculty' })).toBeEnabled()
    expect(screen.getByRole('button', { name: 'Create Institution' })).toBeEnabled()
    expect(screen.getByRole('button', { name: 'Create Institution' })).toHaveAttribute('type', 'button')
  })

  it.each(['institution-1', 'institution /?#'])('continues to confirmation for %s', (institutionId) => {
    const encodedId = encodeURIComponent(institutionId)
    renderWithProviders(
      <Routes>
        <Route path='/institution-onboarding/faculties/:institutionId' element={<CreateFacultiesPage />} />
        <Route path='/institution-onboarding/confirm/:institutionId' element={<ConfirmationPage />} />
      </Routes>,
      {
        initialEntries: [`/institution-onboarding/faculties/${encodedId}`],
        preloadedState: { user: { currentUser: mockCurrentUser } },
      },
    )

    fireEvent.click(screen.getByRole('button', { name: 'Create Institution' }))

    expect(screen.getByRole('heading', { name: 'Confirm institution' })).toBeInTheDocument()
    expect(screen.getByText(institutionId)).toBeInTheDocument()
    expect(screen.getByLabelText('Current path')).toHaveTextContent(`/institution-onboarding/confirm/${encodedId}`)
    expect(screen.queryByRole('button', { name: 'Create Institution' })).not.toBeInTheDocument()
  })
})
