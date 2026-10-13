import { CrmSidebarItem } from '@/components/elements/CrmSidebar/CrmSidebarItem/CrmSidebarItem'
import { renderWithProviders, screen } from '@/test'
import { createSidebarItem } from '@/test/fixtures'
import { describe, expect, it } from 'vitest'

describe('CrmSidebarItem', () => {
  it('links to the item destination', () => {
    renderWithProviders(
      <CrmSidebarItem item={createSidebarItem({ id: 'overview', label: 'Overview', to: '/overview' })} />,
    )

    expect(screen.getByRole('link', { name: 'Overview' })).toHaveAttribute('href', '/overview')
  })

  it('marks the item active when the current path matches the destination', () => {
    renderWithProviders(
      <CrmSidebarItem item={createSidebarItem({ id: 'overview', label: 'Overview', to: '/overview' })} />,
      { initialEntries: ['/overview'] },
    )

    expect(screen.getByRole('link', { name: 'Overview' })).toHaveAttribute('aria-current', 'page')
  })

  it('marks the item active when a string matchPath matches', () => {
    renderWithProviders(
      <CrmSidebarItem
        item={createSidebarItem({
          id: 'institutions',
          label: 'Institutions',
          matchPaths: ['/institution-onboarding/details'],
          to: '/institutions',
        })}
      />,
      { initialEntries: ['/institution-onboarding/details'] },
    )

    expect(screen.getByRole('link', { name: 'Institutions' })).toHaveAttribute('aria-current', 'page')
  })

  it('marks the item active when a regex matchPath matches', () => {
    renderWithProviders(
      <CrmSidebarItem
        item={createSidebarItem({
          id: 'institutions',
          label: 'Institutions',
          matchPaths: [/^\/institution/],
          to: '/institutions',
        })}
      />,
      { initialEntries: ['/institution-onboarding/details'] },
    )

    expect(screen.getByRole('link', { name: 'Institutions' })).toHaveAttribute('aria-current', 'page')
  })

  it('renders nothing for external items', () => {
    const { container } = renderWithProviders(
      <CrmSidebarItem
        item={{
          href: 'https://docs.example.com',
          icon: 'book',
          id: 'docs',
          label: 'Docs',
          requiresRole: ['platform-admin'],
          salesRepOnly: false,
          tabIndex: 0,
          type: 'external',
        }}
      />,
    )

    expect(container).toBeEmptyDOMElement()
  })

  it.each(['/units', '/another-institution/faculty/units', '/institution-1/faculty-other'])(
    'does not select Faculty for unrelated path %s',
    (path) => {
      renderWithProviders(
        <CrmSidebarItem
          item={createSidebarItem({
            id: 'faculty',
            label: 'Faculty',
            to: '/institution-1/faculty',
            matchPaths: ['/institution-1/faculty/units'],
          })}
        />,
        { initialEntries: [path] },
      )

      expect(screen.getByRole('link', { name: 'Faculty' })).not.toHaveAttribute('aria-current')
      expect(screen.getByRole('link', { name: 'Faculty' })).toHaveAttribute('href', '/institution-1/faculty')
    },
  )
})
