import { InstitutionDashboardRoutes } from '@/features/InstitutionDashboard/InstitutionDashboardRoutes'
import { renderWithProviders, screen } from '@/test'
import { describe, expect, it, vi } from 'vitest'

vi.mock('@/layout/InstitutionDashboardLayout/InstitutionDashboardLayout', async () => {
  const { Outlet } = await import('react-router')
  return { InstitutionDashboardLayout: () => <Outlet /> }
})

vi.mock('@/features/InstitutionDashboard/pages/ListFacultyPage/ListFacultyPage', () => ({
  ListFacultyPage: () => <h1>Faculty list</h1>,
}))

describe('FacultyRoutes', () => {
  it('renders the faculty list at the parent route', () => {
    renderWithProviders(<InstitutionDashboardRoutes />, {
      initialEntries: ['/institution-1/faculty'],
    })

    expect(screen.getByRole('heading', { name: 'Faculty list' })).toBeInTheDocument()
    expect(screen.queryByText('Select a faculty to view its units.')).not.toBeInTheDocument()
  })

  it('renders the units child without repeating the faculty prefix', () => {
    renderWithProviders(<InstitutionDashboardRoutes />, {
      initialEntries: ['/institution-1/faculty/units'],
    })

    expect(screen.getByText('Select a faculty to view its units.')).toBeInTheDocument()
    expect(screen.queryByRole('heading', { name: 'Faculty list' })).not.toBeInTheDocument()
  })
})
