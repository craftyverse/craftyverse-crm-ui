import { InstitutionDashboardTopNav } from '@/features/InstitutionDashboard/components/InstitutionDashboardTopNav/InstitutionDashboardTopNav'
import { mockCurrentUser, renderWithProviders, screen } from '@/test'
import { Route, Routes } from 'react-router'
import { describe, expect, it, vi } from 'vitest'

vi.mock('@/features/InstitutionDashboard/components/InstitutionSwitcher/InstitutionSwitcher', () => ({
  InstitutionSwitcher: ({ institutionId }: { institutionId: string }) => <span>Switcher: {institutionId}</span>,
}))

describe('InstitutionDashboardTopNav', () => {
  it.each([
    ['/institution-1', 'Dashboard'],
    ['/institution-1/faculty', 'Faculty'],
    ['/institution-1/faculty/units', 'Faculty'],
    ['/institution-1/faculty/units?facultyId=faculty-1', 'Faculty'],
    ['/institution-1/faculty/units/unit-1', 'Faculty'],
    ['/institution-1/units', 'Units'],
    ['/institution-1/faculty-other', 'Hi, Ada'],
  ])('keeps the section heading at %s', (path, title) => {
    renderWithProviders(
      <Routes>
        <Route path='/:institutionId/*' element={<InstitutionDashboardTopNav />} />
      </Routes>,
      { initialEntries: [path], preloadedState: { user: mockCurrentUser } },
    )

    expect(screen.getByRole('heading', { name: title })).toBeInTheDocument()
    expect(screen.getByText('Switcher: institution-1')).toBeInTheDocument()
  })
})
