import { CrmSidebar } from '@/components/elements/CrmSidebar/CrmSidebar'
import { renderWithProviders, screen } from '@/test'
import { createSidebarGroup, createSidebarItem, createSidebarSection } from '@/test/fixtures'
import { describe, expect, it } from 'vitest'

describe('CrmSidebar', () => {
  it('renders section titles, items, and expanded groups', () => {
    renderWithProviders(
      <CrmSidebar
        sections={[
          createSidebarSection({
            id: 'management',
            items: [
              createSidebarItem({ id: 'overview', label: 'Overview', to: '/overview' }),
              createSidebarGroup({
                children: [createSidebarItem({ id: 'reports', label: 'Reports', to: '/reports' })],
                defaultExpanded: true,
                id: 'analytics',
                label: 'Analytics',
              }),
            ],
            title: 'Management',
          }),
        ]}
      />,
    )

    expect(screen.getByText('Craftyverse CRM')).toBeInTheDocument()
    expect(screen.getByText('Management')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Overview' })).toHaveAttribute('href', '/overview')
    expect(screen.getByText('Analytics')).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Reports' })).toHaveAttribute('href', '/reports')
  })
})
