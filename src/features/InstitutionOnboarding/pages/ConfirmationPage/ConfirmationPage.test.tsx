import { ConfirmationPage } from '@/features/InstitutionOnboarding/pages/ConfirmationPage/ConfirmationPage'
import { fireEvent, renderWithProviders, screen } from '@/test'
import { skipToken } from '@reduxjs/toolkit/query/react'
import { Route, Routes, useLocation, useParams } from 'react-router'
import { beforeEach, describe, expect, it, vi } from 'vitest'

const { retrieveInstitution } = vi.hoisted(() => ({ retrieveInstitution: vi.fn() }))

vi.mock('@/store/api/institution-onboarding/institution-onboarding.api', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/store/api/institution-onboarding/institution-onboarding.api')>()),
  useRetrieveInstitutionQuery: retrieveInstitution,
}))

const institution = {
  name: 'Sydney Learning Centre',
  type: 'school',
  location: { city: 'sydney' },
}

const Dashboard = () => {
  const { pathname } = useLocation()
  const { institutionId } = useParams()

  return (
    <div>
      <h1>Institution dashboard</h1>
      <output aria-label='Current path'>{pathname}</output>
      <p>{institutionId}</p>
    </div>
  )
}

const PageRoutes = () => (
  <Routes>
    <Route path='/institution-onboarding/confirm/:institutionId?' element={<ConfirmationPage />} />
    <Route path='/institution/:institutionId?' element={<Dashboard />} />
  </Routes>
)

const renderPage = (path = '/institution-onboarding/confirm/institution-1') =>
  renderWithProviders(<PageRoutes />, { initialEntries: [path] })

describe('ConfirmationPage', () => {
  beforeEach(() => {
    retrieveInstitution.mockReset().mockReturnValue({ data: institution })
  })

  it('retrieves the institution and displays its details with the confirmation message', () => {
    renderPage()

    expect(retrieveInstitution).toHaveBeenCalledWith({ institutionId: 'institution-1' })
    expect(screen.getByText('Institution Created')).toBeInTheDocument()
    expect(
      screen.getByText(
        'Your institution is ready. Head to your dashboard to add units, upload resources and invite your team.',
      ),
    ).toBeInTheDocument()
    expect(screen.getByText('Sydney Learning Centre')).toBeInTheDocument()
    expect(screen.getByText('School')).toBeInTheDocument()
    expect(screen.getByText('Sydney')).toBeInTheDocument()
    const button = screen.getByRole('button', { name: 'Go to institution dashboard' })
    expect(button).toBeEnabled()
    expect(button).toHaveAttribute('type', 'button')
  })

  it('renders safely before institution data is available and updates when it arrives', () => {
    retrieveInstitution.mockReturnValue({ data: undefined })
    const { rerender } = renderPage()

    expect(screen.getByText('Institution Created')).toBeInTheDocument()
    expect(screen.queryByText('Sydney Learning Centre')).not.toBeInTheDocument()
    expect(screen.queryByText('School')).not.toBeInTheDocument()
    expect(screen.queryByText('Sydney')).not.toBeInTheDocument()
    expect(screen.queryByText(/undefined|null/)).not.toBeInTheDocument()

    retrieveInstitution.mockReturnValue({ data: institution })
    rerender(<PageRoutes />)

    expect(screen.getByText('Sydney Learning Centre')).toBeInTheDocument()
    expect(screen.getByText('School')).toBeInTheDocument()
    expect(screen.getByText('Sydney')).toBeInTheDocument()
  })

  it.each(['institution-1', 'institution /?#'])('opens the dashboard for %s', (institutionId) => {
    const encodedId = encodeURIComponent(institutionId)
    renderPage(`/institution-onboarding/confirm/${encodedId}`)

    expect(retrieveInstitution).toHaveBeenCalledWith({ institutionId })
    fireEvent.click(screen.getByRole('button', { name: 'Go to institution dashboard' }))

    expect(screen.getByRole('heading', { name: 'Institution dashboard' })).toBeInTheDocument()
    expect(screen.getByLabelText('Current path')).toHaveTextContent(`/institution/${encodedId}`)
    expect(screen.getByText(institutionId)).toBeInTheDocument()
    expect(screen.queryByText('Institution Created')).not.toBeInTheDocument()
  })

  it('skips retrieval without an institution ID and uses the empty-ID dashboard fallback', () => {
    retrieveInstitution.mockReturnValue({ data: undefined })
    renderPage('/institution-onboarding/confirm')

    expect(retrieveInstitution).toHaveBeenCalledWith(skipToken)
    expect(screen.getByText('Institution Created')).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Go to institution dashboard' }))

    expect(screen.getByRole('heading', { name: 'Institution dashboard' })).toBeInTheDocument()
    expect(screen.getByLabelText('Current path')).toHaveTextContent(/^\/institution\/$/)
  })
})
