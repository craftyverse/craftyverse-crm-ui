import { AdminDashboardNav } from '@/features/AdminDashboard/components/AdminDashboardNav/AdminDashboardNav'
import { renderWithProviders, screen } from '@/test'
import { describe, expect, it } from 'vitest'

describe('AdminDashboardNav', () => {
  it('renders the management and support sidebar links', () => {
    renderWithProviders(<AdminDashboardNav />)

    expect(screen.getByText('Management')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Overview' })).toHaveAttribute('href', '/overview')
    expect(screen.getByRole('link', { name: 'Institutions' })).toHaveAttribute('href', '/institutions')
    expect(screen.getByText('Support')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'System Settings' })).toHaveAttribute('href', '/settings')
  })
})
