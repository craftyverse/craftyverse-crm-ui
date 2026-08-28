import { InstitutionOnboardingLayout } from '@/features/Institutions/layouts/InstitutionOnboardingLayout/InstitutionOnboardingLayout'
import { renderWithProviders } from '@/test'
import { describe, expect, it } from 'vitest'

describe('InstitutionOnboardingLayout', () => {
  it('renders without producing markup while the layout is a stub', () => {
    const { container } = renderWithProviders(<InstitutionOnboardingLayout />)

    expect(container).toBeEmptyDOMElement()
  })
})
