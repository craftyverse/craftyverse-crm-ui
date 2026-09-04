import progressStyles from '@/features/Institutions/components/InstitutionOnboardingProgress/InstitutionOnboardingProgress.module.scss'
import { InstitutionOnboardingLayout } from '@/features/Institutions/layouts/InstitutionOnboardingLayout/InstitutionOnboardingLayout'
import styles from '@/features/Institutions/layouts/InstitutionOnboardingLayout/InstitutionOnboardingLayout.module.scss'
import { renderWithProviders } from '@/test'
import { screen, within } from '@testing-library/react'
import { Route, Routes } from 'react-router'
import { describe, expect, it } from 'vitest'

describe('InstitutionOnboardingLayout', () => {
  const routes = [
    { path: '/institution-onboarding/details', activeTitle: 'Institution Details' },
    { path: '/institution-onboarding/faculties', activeTitle: 'Add Faculties' },
    { path: '/institution-onboarding/review', activeTitle: 'Review' },
    { path: '/institution-onboarding/unknown', activeTitle: 'Institution Details' },
  ]

  const renderLayout = (path: string) =>
    renderWithProviders(
      <Routes>
        <Route element={<InstitutionOnboardingLayout />} path='/institution-onboarding'>
          <Route element={<div>Nested onboarding content</div>} path='*' />
        </Route>
      </Routes>,
      { initialEntries: [path] },
    )

  it.each(routes)('selects the correct progress step at $path', ({ path, activeTitle }) => {
    const { container } = renderLayout(path)

    const activeBadge = container.querySelector(`.${progressStyles.activeBadge}`)

    expect(activeBadge).toBeInTheDocument()
    expect(within(activeBadge as HTMLElement).getByText(activeTitle)).toBeInTheDocument()
    expect(container.querySelectorAll(`.${progressStyles.activeBadge}`)).toHaveLength(1)
  })

  it('renders navigation chrome and nested route content', () => {
    const { container } = renderLayout('/institution-onboarding/details')

    expect(screen.getByText('GETTING STARTED')).toBeInTheDocument()
    expect(container.querySelector(`.${styles.onboardingContent}`)).toBeInTheDocument()
    expect(container.querySelector(`main.${styles.outlet}`)).toBeInTheDocument()
    expect(screen.getByText('Nested onboarding content')).toBeInTheDocument()

    expect(screen.getByRole('link', { name: 'Dashboard' })).toHaveAttribute('href', '/dashboard')
    expect(screen.getByRole('link', { name: 'Institutions' })).toHaveAttribute('href', '/institutions')
    expect(screen.getByText('Create Institution')).toBeInTheDocument()

    const exitButton = screen.getByRole('button', { name: 'Exit' })

    expect(exitButton).toHaveAttribute('type', 'button')
    expect(exitButton).toHaveStyle({ width: '76px' })
    expect(within(exitButton).getByText('Exit').parentElement).toHaveClass(styles.exitButton)
    expect(exitButton.querySelector('svg')).toHaveAttribute('width', '16')
  })
})
