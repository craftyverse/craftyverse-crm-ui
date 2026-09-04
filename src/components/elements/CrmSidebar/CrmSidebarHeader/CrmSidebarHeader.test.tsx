import { CrmSidebarHeader } from '@/components/elements/CrmSidebar/CrmSidebarHeader/CrmSidebarHeader'
import { renderWithProviders, screen } from '@/test'
import { describe, expect, it } from 'vitest'

describe('CrmSidebarHeader', () => {
  it('renders the compact logo and product name', () => {
    renderWithProviders(<CrmSidebarHeader />)

    expect(screen.getByRole('img', { name: 'Craftyverse' })).toBeInTheDocument()
    expect(screen.getByText('Craftyverse CRM')).toBeInTheDocument()
  })
})
