import { AdminDashboardLayout } from '@/features/AdminDashboard/layout/AdminDashboardLayout/AdminDashboardLayout'
import { mockCurrentUser, renderWithProviders, screen } from '@/test'
import { Route, Routes } from 'react-router'
import { describe, expect, it } from 'vitest'

describe('AdminDashboardLayout', () => {
  it('renders navigation chrome around nested page content', () => {
    renderWithProviders(
      <Routes>
        <Route element={<AdminDashboardLayout />}>
          <Route element={<div>Dashboard content</div>} path='/overview' />
        </Route>
      </Routes>,
      {
        initialEntries: ['/overview'],
        preloadedState: { user: { currentUser: mockCurrentUser } },
      },
    )

    expect(screen.getByRole('link', { name: 'Overview' })).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Hi, Ada' })).toBeInTheDocument()
    expect(screen.getByText('Dashboard content')).toBeInTheDocument()
  })
})
