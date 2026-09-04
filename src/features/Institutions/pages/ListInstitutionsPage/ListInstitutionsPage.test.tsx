import { ListInstitutionPage } from '@/features/Institutions/pages/ListInstitutionsPage/ListInstitutionsPage'
import { fireEvent, renderWithProviders, screen } from '@/test'
import { Route, Routes } from 'react-router'
import { describe, expect, it } from 'vitest'

describe('ListInstitutionPage', () => {
  it('navigates to institution onboarding when creating an institution', () => {
    renderWithProviders(
      <Routes>
        <Route element={<ListInstitutionPage />} path='/' />
        <Route element={<div>Onboarding details</div>} path='/institution-onboarding/details' />
      </Routes>,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Create Institution' }))

    expect(screen.getByText('Onboarding details')).toBeInTheDocument()
  })
})
