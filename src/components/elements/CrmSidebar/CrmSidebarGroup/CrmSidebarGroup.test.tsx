import { CrmSidebarGroup } from '@/components/elements/CrmSidebar/CrmSidebarGroup'
import { fireEvent, renderWithProviders, screen, waitFor } from '@/test'
import { createSidebarGroup, createSidebarItem } from '@/test/fixtures'
import { Link } from 'react-router'
import { describe, expect, it } from 'vitest'

const reportsGroup = createSidebarGroup({
  children: [createSidebarItem({ id: 'reports', label: 'Reports', to: '/reports' })],
  id: 'dashboard',
  label: 'Dashboard',
})

describe('CrmSidebarGroup', () => {
  it.each([
    ['/reports', undefined],
    ['/reports/details', ['/reports/details']],
    ['/reports/details', [/^\/reports\//]],
  ])('highlights the collapsed parent for a child matching %s', (path, matchPaths) => {
    renderWithProviders(
      <CrmSidebarGroup
        group={{
          ...reportsGroup,
          children: [createSidebarItem({ id: 'reports', label: 'Reports', to: '/reports', matchPaths })],
        }}
      />,
      { initialEntries: [path] },
    )

    expect(screen.getByText('Dashboard').closest('[data-active]')).toHaveAttribute('data-active', 'true')
    expect(screen.queryByRole('link', { name: 'Reports' })).not.toBeInTheDocument()
  })

  it.each(['/other', '/reports-other', '/reports/details'])(
    'does not highlight the parent for an unmatched route %s',
    (path) => {
      renderWithProviders(<CrmSidebarGroup group={reportsGroup} />, { initialEntries: [path] })

      expect(screen.getByText('Dashboard').closest('[data-active]')).toHaveAttribute('data-active', 'false')
    },
  )

  it('updates the parent highlight when navigating to and away from a child', () => {
    renderWithProviders(
      <>
        <CrmSidebarGroup group={{ ...reportsGroup, defaultExpanded: true }} />
        <Link to='/other'>Other page</Link>
      </>,
    )

    fireEvent.click(screen.getByRole('link', { name: 'Reports' }))
    expect(screen.getByRole('link', { name: 'Reports' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByText('Dashboard').closest('[data-active]')).toHaveAttribute('data-active', 'true')

    fireEvent.click(screen.getByRole('link', { name: 'Other page' }))
    expect(screen.getByRole('link', { name: 'Reports' })).not.toHaveAttribute('aria-current')
    expect(screen.getByText('Dashboard').closest('[data-active]')).toHaveAttribute('data-active', 'false')
  })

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
