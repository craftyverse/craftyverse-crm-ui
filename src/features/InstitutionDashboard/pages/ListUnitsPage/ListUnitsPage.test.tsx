import { ListUnitsPage } from '@/features/InstitutionDashboard/pages/ListUnitsPage/ListUnitsPage'
import { renderWithProviders, screen } from '@/test'
import { mockFaculty } from '@/test/faculty'
import { Route, Routes } from 'react-router'
import { afterEach, describe, expect, it, vi } from 'vitest'

vi.hoisted(() => vi.stubEnv('VITE_CRM_API_URL', 'https://crm.test'))
afterEach(() => vi.unstubAllGlobals())

const renderPage = (search = '') =>
  renderWithProviders(
    <Routes>
      <Route path='/:institutionId/faculty/units' element={<ListUnitsPage />} />
    </Routes>,
    { initialEntries: [`/institution-1/faculty/units${search}`] },
  )

describe('ListUnitsPage', () => {
  it('retrieves the faculty identified by a direct URL', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(
        async () =>
          new Response(JSON.stringify(mockFaculty), {
            headers: { 'Content-Type': 'application/json' },
          }),
      ),
    )
    renderPage('?facultyId=faculty-1')
    expect(await screen.findByRole('heading', { name: mockFaculty.name })).toBeInTheDocument()
  })

  it('requires a faculty ID without fetching', () => {
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)
    renderPage()
    expect(screen.getByText('Select a faculty to view its units.')).toBeInTheDocument()
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('rejects a faculty from a different institution', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(
        async () =>
          new Response(JSON.stringify({ ...mockFaculty, institutionId: 'other' }), {
            headers: { 'Content-Type': 'application/json' },
          }),
      ),
    )
    renderPage('?facultyId=faculty-1')
    expect(await screen.findByRole('alert')).toHaveTextContent('Faculty does not belong to this institution.')
    expect(screen.queryByRole('heading')).not.toBeInTheDocument()
  })
})
