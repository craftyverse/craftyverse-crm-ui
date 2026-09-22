import { CreateFacultiesPage } from '@/features/InstitutionOnboarding/pages/CreateFacultiesPage'
import { mockCurrentUser, renderWithProviders, screen } from '@/test'
import { MemoryRouter, Route, Routes } from 'react-router'
import { describe, expect, it } from 'vitest'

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
})
