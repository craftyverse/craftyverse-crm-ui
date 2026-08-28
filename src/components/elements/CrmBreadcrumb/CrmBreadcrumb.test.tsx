import { CrmBreadcrumb } from '@/components/elements/CrmBreadcrumb/CrmBreadcrumb'
import { renderWithProviders } from '@/test'
import { describe, expect, it } from 'vitest'

describe('CrmBreadcrumb', () => {
  it('renders without producing markup while the component is a stub', () => {
    const { container } = renderWithProviders(<CrmBreadcrumb label='Institutions' />)

    expect(container).toBeEmptyDOMElement()
  })
})
