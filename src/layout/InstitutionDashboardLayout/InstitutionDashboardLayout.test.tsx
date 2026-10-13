import { InstitutionDashboardLayout } from '@/layout/InstitutionDashboardLayout/InstitutionDashboardLayout'
import { renderWithProviders, screen, within } from '@/test'
import { Route, Routes } from 'react-router'
import { describe, expect, it, vi } from 'vitest'

vi.mock('@/features/InstitutionDashboard/components/InstitutionDashboardNav/InstitutionDashboardNav', () => ({
  InstitutionDashboardNav: () => <nav aria-label='Institution navigation' />,
}))
vi.mock('@/features/InstitutionDashboard/components/InstitutionDashboardTopNav/InstitutionDashboardTopNav', () => ({
  InstitutionDashboardTopNav: () => <header>Institution header</header>,
}))

describe('InstitutionDashboardLayout', () => {
  it('renders navigation and the header around the nested page outlet', () => {
    renderWithProviders(
      <Routes>
        <Route path='/:institutionId' element={<InstitutionDashboardLayout />}>
          <Route path='faculty' element={<h1>Faculty content</h1>} />
        </Route>
      </Routes>,
      { initialEntries: ['/institution-1/faculty'] },
    )

    expect(screen.getByRole('navigation', { name: 'Institution navigation' })).toBeInTheDocument()
    expect(screen.getByText('Institution header')).toBeInTheDocument()
    expect(within(screen.getByRole('main')).getByRole('heading', { name: 'Faculty content' })).toBeInTheDocument()
  })
})
