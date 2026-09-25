import { InstitutionDashboardRoutes } from '@/features/InstitutionDashboard/InstitutionDashboardRoutes'
import { fireEvent, mockCurrentUser, renderWithProviders, screen } from '@/test'
import { useLocation } from 'react-router'
import { describe, expect, it } from 'vitest'

const CurrentPath = () => <output aria-label='Current path'>{useLocation().pathname}</output>

describe('InstitutionDashboardRoutes', () => {
  it.each(['4428c845-c42f-450f-a237-21b1d892436d', 'campus/north ?#'])(
    'preserves institution %s when switching sidebar tabs',
    (institutionId) => {
      const basePath = `/institution/${encodeURIComponent(institutionId)}`
      renderWithProviders(
        <>
          <InstitutionDashboardRoutes />
          <CurrentPath />
        </>,
        {
          initialEntries: [basePath],
          preloadedState: { user: { currentUser: mockCurrentUser } },
        },
      )

      for (const [label, path] of [
        ['Faculty', '/faculty'],
        ['Units', '/unit'],
        ['Dashboard', ''],
      ]) {
        fireEvent.click(screen.getByRole('link', { name: label }))

        expect(screen.getByLabelText('Current path').textContent).toBe(`${basePath}${path}`)
        expect(screen.getByRole('heading', { name: label })).toBeInTheDocument()
        expect(screen.getByRole('link', { name: label })).toHaveAttribute('aria-current', 'page')
      }
    },
  )
})
