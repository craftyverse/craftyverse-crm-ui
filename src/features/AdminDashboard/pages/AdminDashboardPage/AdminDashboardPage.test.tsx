import { AdminDashboardPage } from '@/features/AdminDashboard/pages/AdminDashboardPage/AdminDashboardPage'
import { renderWithProviders, screen } from '@/test'
import { describe, expect, it } from 'vitest'

describe('AdminDashboardPage', () => {
  it('renders the dashboard heading', () => {
    renderWithProviders(<AdminDashboardPage />)

    expect(screen.getByText('Dashboard')).toBeInTheDocument()
  })
})
