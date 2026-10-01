import { LoginPage } from '@/features/Auth/pages/LoginPage/LoginPage'
import { fireEvent, renderWithProviders, screen, waitFor } from '@/test'
import { Route, Routes } from 'react-router'
import { describe, expect, it, vi } from 'vitest'

const { login, unwrap } = vi.hoisted(() => {
  const unwrap = vi.fn().mockResolvedValue(undefined)
  const login = vi.fn().mockReturnValue({ unwrap })

  return { login, unwrap }
})

vi.mock('@/store/api/auth/auth.api', async (importOriginal) => {
  const original = await importOriginal<typeof import('@/store/api/auth/auth.api')>()

  return {
    ...original,
    useLoginMutation: () => [login],
  }
})

vi.mock('@/features/Auth/pages/LoginPage/components/LoginPaper', () => ({
  LoginPaper: ({ onSubmit }: { onSubmit: (values: { email: string; password: string }) => Promise<void> }) => (
    <button
      type='button'
      onClick={() => {
        void onSubmit({ email: 'ada@example.com', password: 'Password1!abc' }).catch(() => undefined)
      }}
    >
      Submit login
    </button>
  ),
}))

describe('LoginPage', () => {
  it('logs in and navigates to the overview page', async () => {
    renderWithProviders(
      <Routes>
        <Route element={<LoginPage />} path='/' />
        <Route element={<div>Overview</div>} path='/overview' />
      </Routes>,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Submit login' }))

    await waitFor(() => expect(screen.getByText('Overview')).toBeInTheDocument())
    expect(login).toHaveBeenCalledWith({ email: 'ada@example.com', password: 'Password1!abc' })
    expect(unwrap).toHaveBeenCalledOnce()
  })

  it('does not navigate when login fails', async () => {
    unwrap.mockRejectedValueOnce(new Error('Invalid credentials'))

    renderWithProviders(
      <Routes>
        <Route element={<LoginPage />} path='/' />
        <Route element={<div>Overview</div>} path='/overview' />
      </Routes>,
    )

    fireEvent.click(screen.getByRole('button', { name: 'Submit login' }))

    await waitFor(() => expect(unwrap).toHaveBeenCalled())
    expect(screen.queryByText('Overview')).not.toBeInTheDocument()
  })
})
