import App from '@/App'
import { renderWithProviders, screen } from '@/test'
import type { ReactNode } from 'react'
import { describe, expect, it, vi } from 'vitest'

const { useCurrentActiveUserQuery } = vi.hoisted(() => ({
  useCurrentActiveUserQuery: vi.fn(),
}))

vi.mock('@/store/api/auth/auth.api', async (importOriginal) => {
  const original = await importOriginal<typeof import('@/store/api/auth/auth.api')>()

  return {
    ...original,
    useCurrentActiveUserQuery: () => useCurrentActiveUserQuery(),
  }
})

vi.mock('@/providers', () => ({
  IconProvider: ({ children }: { children?: ReactNode }) => children,
}))

vi.mock('@/features/Auth/AuthRoutes', () => ({
  AuthRoutes: () => <div>Auth routes</div>,
}))

vi.mock('@/features/AdminDashboard/AdminDashboardRoutes', () => ({
  AdminDashboardRoutes: () => <div>Admin routes</div>,
}))

vi.mock('@/features/InstitutionOnboarding/InstitutionOnboardingRoutes', () => ({
  InstitutionOnboardingRoutes: () => <div>Institution onboarding routes</div>,
}))

describe('App', () => {
  it('shows a loading indicator while the current user is loading', () => {
    useCurrentActiveUserQuery.mockReturnValue({ error: undefined, isLoading: true })

    renderWithProviders(<App />, { withRouter: false })

    expect(screen.getByRole('progressbar', { name: 'Loading' })).toBeInTheDocument()
  })

  it('renders application routes when the current user is unauthenticated', () => {
    useCurrentActiveUserQuery.mockReturnValue({
      error: { data: {}, status: 401 },
      isLoading: false,
    })

    renderWithProviders(<App />, { withRouter: false })

    expect(screen.getByText('Auth routes')).toBeInTheDocument()
    expect(screen.getByText('Admin routes')).toBeInTheDocument()
    expect(screen.getByText('Institution onboarding routes')).toBeInTheDocument()
  })

  it('shows an error message when the current user request fails unexpectedly', () => {
    useCurrentActiveUserQuery.mockReturnValue({
      error: { data: {}, status: 500 },
      isLoading: false,
    })

    renderWithProviders(<App />, { withRouter: false })

    expect(screen.getByText('An error has occurred')).toBeInTheDocument()
  })

  it('renders application routes after the current user has loaded', () => {
    useCurrentActiveUserQuery.mockReturnValue({ error: undefined, isLoading: false })

    renderWithProviders(<App />, { withRouter: false })

    expect(screen.getByText('Auth routes')).toBeInTheDocument()
    expect(screen.getByText('Admin routes')).toBeInTheDocument()
    expect(screen.getByText('Institution onboarding routes')).toBeInTheDocument()
  })
})
