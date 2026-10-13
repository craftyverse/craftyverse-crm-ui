import { ListUnitsPage } from '@/features/InstitutionDashboard/pages/ListUnitsPage/ListUnitsPage'
import { renderWithProviders, screen } from '@/test'
import { mockFaculty } from '@/test/faculty'
import { Route, Routes } from 'react-router'
import { describe, expect, it } from 'vitest'

describe('ListUnitsPage', () => {
  it('renders the selected faculty from Redux', () => {
    renderWithProviders(
      <Routes>
        <Route path='/:institutionId/faculty/units' element={<ListUnitsPage />} />
      </Routes>,
      { initialEntries: ['/institution-1/faculty/units'], preloadedState: { faculty: mockFaculty } },
    )

    expect(screen.getByRole('heading', { name: mockFaculty.name })).toBeInTheDocument()
    expect(screen.getByText('institution-1 faculty-1')).toBeInTheDocument()
  })

  it.each([null, { ...mockFaculty, institutionId: 'another-institution' }])(
    'requests faculty selection when there is no matching faculty: %j',
    (faculty) => {
      renderWithProviders(
        <Routes>
          <Route path='/:institutionId/faculty/units' element={<ListUnitsPage />} />
        </Routes>,
        { initialEntries: ['/institution-1/faculty/units'], preloadedState: { faculty } },
      )

      expect(screen.getByText('Select a faculty to view its units.')).toBeInTheDocument()
      expect(screen.queryByRole('heading')).not.toBeInTheDocument()
    },
  )
})
