import { AuthRoutes } from '@/features/Auth/AuthRoutes'
import { InstitutionDashboardRoutes } from '@/features/InstitutionDashboard/InstitutionDashboardRoutes'
import { fireEvent, mockCurrentUser, renderWithProviders, screen } from '@/test'
import { useLocation } from 'react-router'
import { describe, expect, it } from 'vitest'

const CurrentPath = () => <output aria-label='Current path'>{useLocation().pathname}</output>

describe('InstitutionDashboardRoutes', () => {
  it.each(['/', '/login'])('renders login on unauthenticated first entry at %s', (path) => {
    renderWithProviders(
      <>
        <AuthRoutes />
        <InstitutionDashboardRoutes />
      </>,
      { initialEntries: [path] },
    )

    expect(screen.getByRole('button', { name: 'Login' })).toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Faculty' })).not.toBeInTheDocument()
  })

  it.each(['/overview', '/institutions', '/units'])(
    'does not render an institution dashboard on the global URL %s',
    (path) => {
      const { container } = renderWithProviders(<InstitutionDashboardRoutes />, {
        initialEntries: [path],
      })

      expect(container).toBeEmptyDOMElement()
    },
  )

  it('renders the institution units page', () => {
    renderWithProviders(
      <>
        <InstitutionDashboardRoutes />
      </>,
      { initialEntries: ['/institution-1/units'], preloadedState: { user: mockCurrentUser } },
    )

    expect(screen.getByText('Unit search page')).toBeInTheDocument()
    expect(screen.getByRole('heading', { name: 'Units' })).toBeInTheDocument()
  })

  it.each(['4428c845-c42f-450f-a237-21b1d892436d', 'campus/north ?#'])(
    'preserves institution %s when switching sidebar tabs',
    (institutionId) => {
      const basePath = `/${encodeURIComponent(institutionId)}`
      renderWithProviders(
        <>
          <InstitutionDashboardRoutes />
          <CurrentPath />
        </>,
        {
          initialEntries: [basePath],
          preloadedState: { user: mockCurrentUser },
        },
      )

      fireEvent.click(screen.getByText('Academic Management'))

      for (const [label, path, heading] of [
        ['Faculties', `${basePath}/faculty`, 'Faculty'],
        ['Dashboard', basePath, 'Dashboard'],
      ]) {
        fireEvent.click(screen.getByRole('link', { name: label }))

        expect(screen.getByLabelText('Current path').textContent).toBe(path)
        expect(screen.getByRole('heading', { name: heading })).toBeInTheDocument()
        expect(screen.getByRole('link', { name: label })).toHaveAttribute('aria-current', 'page')
      }
    },
  )

  it.each(['4428c845-c42f-450f-a237-21b1d892436d', 'campus/north ?#'])(
    'selects Faculty on institution %s nested units while keeping Units linked to institution units',
    (institutionId) => {
      const basePath = `/${encodeURIComponent(institutionId)}`
      renderWithProviders(
        <>
          <InstitutionDashboardRoutes />
          <CurrentPath />
        </>,
        {
          initialEntries: [`${basePath}/faculty/units?facultyId=faculty-1`],
          preloadedState: { user: mockCurrentUser },
        },
      )

      fireEvent.click(screen.getByText('Academic Management'))

      expect(screen.getByRole('link', { name: 'Faculties' })).toHaveAttribute('aria-current', 'page')
      expect(screen.getByRole('link', { name: 'Faculties' })).toHaveAttribute('href', `${basePath}/faculty`)
      expect(screen.getByRole('link', { name: 'Dashboard' })).not.toHaveAttribute('aria-current')
      expect(screen.getByRole('link', { name: 'Units' })).not.toHaveAttribute('aria-current')
      expect(screen.getByRole('link', { name: 'Units' })).toHaveAttribute('href', `${basePath}/units`)
      expect(screen.getByRole('heading', { name: 'Faculty' })).toBeInTheDocument()

      fireEvent.click(screen.getByRole('link', { name: 'Faculties' }))

      expect(screen.getByLabelText('Current path').textContent).toBe(`${basePath}/faculty`)
      expect(screen.getByRole('link', { name: 'Faculties' })).toHaveAttribute('aria-current', 'page')

      fireEvent.click(screen.getByRole('link', { name: 'Units' }))

      expect(screen.getByLabelText('Current path').textContent).toBe(`${basePath}/units`)
      expect(screen.getByRole('link', { name: 'Units' })).toHaveAttribute('aria-current', 'page')
      expect(screen.getByRole('link', { name: 'Faculties' })).not.toHaveAttribute('aria-current')
    },
  )
})
