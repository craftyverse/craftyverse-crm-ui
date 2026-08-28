import { InstitutionsRoutes } from '@/features/Institutions/InstitutionsRoutes'
import { renderWithProviders, screen } from '@/test'
import { describe, expect, it } from 'vitest'

describe('InstitutionsRoutes', () => {
  it('renders the onboarding details route', () => {
    renderWithProviders(<InstitutionsRoutes />, {
      initialEntries: ['/institution-onboarding/details'],
    })

    expect(screen.getByText('hiii')).toBeInTheDocument()
  })
})
