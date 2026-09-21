import { OnboardingLayout } from '@/features/Auth/layouts/OnboardingLayout/OnboardingLayout'
import { renderWithProviders, screen } from '@/test'
import { Route, Routes } from 'react-router'
import { describe, expect, it } from 'vitest'

describe('OnboardingLayout', () => {
  it('renders nested route content through its outlet', () => {
    renderWithProviders(
      <Routes>
        <Route element={<OnboardingLayout />}>
          <Route element={<div>Login child</div>} path='/' />
        </Route>
      </Routes>,
    )

    expect(screen.getByText('Login child')).toBeInTheDocument()
  })
})
