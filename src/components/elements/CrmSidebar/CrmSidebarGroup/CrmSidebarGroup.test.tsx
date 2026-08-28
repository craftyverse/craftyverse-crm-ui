import { CrmSidebarGroup } from '@/components/elements/CrmSidebar/CrmSidebarGroup/CrmSidebarGroup'
import { createSidebarGroup, createSidebarItem } from '@/test/fixtures'
import { fireEvent, renderWithProviders, screen, waitFor } from '@/test'
import { describe, expect, it } from 'vitest'

const reportsGroup = createSidebarGroup({
  children: [createSidebarItem({ id: 'reports', label: 'Reports', to: '/reports' })],
  id: 'dashboard',
  label: 'Dashboard',
})

describe('CrmSidebarGroup', () => {
  it('expands to reveal child items and collapses them again', async () => {
    renderWithProviders(<CrmSidebarGroup group={reportsGroup} />)

    expect(screen.queryByRole('link', { name: 'Reports' })).not.toBeInTheDocument()

    fireEvent.click(screen.getByText('Dashboard'))

    expect(screen.getByRole('link', { name: 'Reports' })).toHaveAttribute('href', '/reports')

    fireEvent.click(screen.getByText('Dashboard'))

    await waitFor(() => expect(screen.queryByRole('link', { name: 'Reports' })).not.toBeInTheDocument())
  })

  it('renders child items when the group starts expanded', () => {
    renderWithProviders(<CrmSidebarGroup group={{ ...reportsGroup, defaultExpanded: true }} />)

    expect(screen.getByRole('link', { name: 'Reports' })).toBeInTheDocument()
  })
})
