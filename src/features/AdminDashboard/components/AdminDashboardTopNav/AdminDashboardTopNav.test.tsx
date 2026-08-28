import { AdminDashboardTopNav } from '@/features/AdminDashboard/components/AdminDashboardTopNav/AdminDashboardTopNav'
import { mockCurrentUser, renderWithProviders, screen } from '@/test'
import { describe, expect, it } from 'vitest'

const preloadedState = {
  user: { currentUser: mockCurrentUser },
}

describe('AdminDashboardTopNav', () => {
  it('renders a personalized greeting on unmapped routes', () => {
    renderWithProviders(<AdminDashboardTopNav />, {
      initialEntries: ['/overview'],
      preloadedState,
    })

    expect(screen.getByRole('heading', { name: 'Hi, Ada' })).toBeInTheDocument()
    expect(screen.getByText('Welcome back!')).toBeInTheDocument()
    expect(screen.getByText('Ada Lovelace')).toBeInTheDocument()
  })

  it.each([
    ['/institutions', 'Institutions', 'Manage institutions on the platform'],
    ['/integrations', 'Integrations', 'Manage platform integrations'],
    ['/billing', 'Payment and Billing', 'Manage payments and billing'],
    ['/docs', 'Documentation', 'Browse platform documentation'],
    ['/help', 'Help Center', 'Find help and support'],
    ['/settings', 'System Settings', 'Manage platform settings'],
  ])('renders the %s heading', (path, title, subtitle) => {
    renderWithProviders(<AdminDashboardTopNav />, {
      initialEntries: [path],
      preloadedState,
    })

    expect(screen.getByRole('heading', { name: title })).toBeInTheDocument()
    expect(screen.getByText(subtitle)).toBeInTheDocument()
  })
})
