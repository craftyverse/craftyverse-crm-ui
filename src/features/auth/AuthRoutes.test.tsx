import { AuthRoutes } from '@/features/Auth/AuthRoutes'
import { renderWithProviders, screen } from '@/test'
import { describe, expect, it, vi } from 'vitest'

vi.mock('@/features/Auth/pages/LoginPage', () => ({
  LoginPage: () => <div>Login page</div>,
}))

describe('AuthRoutes', () => {
  it('redirects the root path to login', () => {
    renderWithProviders(<AuthRoutes />)

    expect(screen.getByText('Login page')).toBeInTheDocument()
  })

  it('renders the login page at /login', () => {
    renderWithProviders(<AuthRoutes />, { initialEntries: ['/login'] })

    expect(screen.getByText('Login page')).toBeInTheDocument()
  })
})
