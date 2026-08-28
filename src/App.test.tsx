import App from '@/App'
import { renderWithProviders, screen } from '@/test'
import type { ReactNode } from 'react'
import { describe, expect, it, vi } from 'vitest'

const { useCurrentActiveUserQuery } = vi.hoisted(() => ({
  useCurrentActiveUserQuery: vi.fn(),
}))

vi.mock('@/store/api/auth.api', async (importOriginal) => {
  const original = await importOriginal<typeof import('@/store/api/auth.api')>()

  return {
    ...original,
    useCurrentActiveUserQuery: () => useCurrentActiveUserQuery(),
  }
})

vi.mock('@/providers', () => ({
  IconProvider: ({ children }: { children?: ReactNode }) => children,
}))

vi.mock('@/features/auth/AuthRoutes', () => ({
  AuthRoutes: () => <div>Auth routes</div>,
}))

vi.mock('@/features/AdminDashboard/AdminDashboardRoutes', () => ({
  AdminDashboardRoutes: () => <div>Admin routes</div>,
}))

vi.mock('@/features/Institutions/InstitutionsRoutes', () => ({
  InstitutionsRoutes: () => <div>Institution routes</div>,
}))

describe('App', () => {
  it('shows a loading indicator while the current user is loading', () => {
    useCurrentActiveUserQuery.mockReturnValue({ isError: false, isLoading: true })

    renderWithProviders(<App />, { withRouter: false })

    expect(screen.getByRole('progressbar', { name: 'Loading' })).toBeInTheDocument()
  })

  it('shows an error message when the current user request fails', () => {
    useCurrentActiveUserQuery.mockReturnValue({ isError: true, isLoading: false })

    renderWithProviders(<App />, { withRouter: false })

    expect(screen.getByText('An error has occured')).toBeInTheDocument()
  })

  it('renders application routes after the current user has loaded', () => {
    useCurrentActiveUserQuery.mockReturnValue({ isError: false, isLoading: false })

    renderWithProviders(<App />, { withRouter: false })

    expect(screen.getByText('Auth routes')).toBeInTheDocument()
    expect(screen.getByText('Admin routes')).toBeInTheDocument()
    expect(screen.getByText('Institution routes')).toBeInTheDocument()
  })
})
