import { AdminDashboardRoutes } from '@/features/AdminDashboard/AdminDashboardRoutes'
import { mockCurrentUser, renderWithProviders, screen } from '@/test'
import { describe, expect, it, vi } from 'vitest'

vi.mock('@/features/AdminDashboard/pages', () => ({
  AdminDashboardPage: () => <div>Dashboard page</div>,
}))

vi.mock('@/features/InstitutionOnboarding/pages/ListInstitutionOnboardingPage', () => ({
  ListInstitutionOnboardingPage: () => <div>Institutions page</div>,
}))

describe('AdminDashboardRoutes', () => {
  const preloadedState = { user: { currentUser: mockCurrentUser } }

  it('renders the dashboard page at /overview', () => {
    renderWithProviders(<AdminDashboardRoutes />, {
      initialEntries: ['/overview'],
      preloadedState,
    })

    expect(screen.getByText('Dashboard page')).toBeInTheDocument()
  })

  it('renders the institutions page at /institutions', () => {
    renderWithProviders(<AdminDashboardRoutes />, {
      initialEntries: ['/institutions'],
      preloadedState,
    })

    expect(screen.getByText('Institutions page')).toBeInTheDocument()
  })
})
