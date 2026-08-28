import styles from '@/components/elements/CrmBreadcrumb/CrmBreadcrumb.module.scss'
import { CrmBreadcrumb } from '@/components/elements/CrmBreadcrumb/CrmBreadcrumb'
import { TestIconProvider } from '@/test/icons'
import { render, screen, within } from '@testing-library/react'
import type { ComponentProps, ReactElement } from 'react'
import { MemoryRouter } from 'react-router'
import { describe, expect, it } from 'vitest'

const renderBreadcrumb = (ui: ReactElement) =>
  render(
    <MemoryRouter>
      <TestIconProvider>{ui}</TestIconProvider>
    </MemoryRouter>,
  )

describe('CrmBreadcrumb', () => {
  it('renders nothing when the items array is empty', () => {
    const { container } = renderBreadcrumb(<CrmBreadcrumb items={[]} />)

    expect(container).toBeEmptyDOMElement()
  })

  it('renders nothing when items is missing at runtime', () => {
    const { container } = renderBreadcrumb(
      <CrmBreadcrumb items={undefined as unknown as ComponentProps<typeof CrmBreadcrumb>['items']} />,
    )

    expect(container).toBeEmptyDOMElement()
  })

  it('renders links, text items, current state, and separators in order', () => {
    const { container } = renderBreadcrumb(
      <CrmBreadcrumb
        items={[
          { label: 'Dashboard', to: '/dashboard' },
          { label: 'Institutions' },
          { current: true, label: 'Institution details', to: '/institutions/123' },
        ]}
      />,
    )

    const list = screen.getByRole('list')
    const listItems = within(list).getAllByRole('listitem')

    expect(list).toHaveClass(styles.container)
    expect(listItems).toHaveLength(3)
    expect(listItems.every((item) => item.classList.contains(styles.item))).toBe(true)
    expect(listItems.map((item) => item.textContent)).toEqual(['Dashboard', 'Institutions', 'Institution details'])

    expect(screen.getByRole('link', { name: 'Dashboard' })).toHaveAttribute('href', '/dashboard')
    expect(screen.getByRole('link', { name: 'Dashboard' })).toHaveClass(styles.breadcrumbLink)

    expect(screen.getByText('Institutions')).toHaveClass(styles.breadcrumbPast)
    expect(screen.getByText('Institution details')).toHaveClass(styles.breadcrumbCurrent)
    expect(screen.queryByRole('link', { name: 'Institution details' })).not.toBeInTheDocument()

    const separators = container.querySelectorAll('svg')

    expect(separators).toHaveLength(2)
    separators.forEach((separator) => {
      expect(separator).toHaveAttribute('aria-hidden', 'true')
      expect(separator).toHaveAttribute('height', '14')
      expect(separator).toHaveAttribute('width', '14')
    })
  })

  it('renders a single item as the current breadcrumb without a separator', () => {
    const { container } = renderBreadcrumb(<CrmBreadcrumb items={[{ label: 'Dashboard' }]} />)

    expect(screen.getByText('Dashboard')).toHaveClass(styles.breadcrumbCurrent)
    expect(screen.queryByRole('link')).not.toBeInTheDocument()
    expect(container.querySelector('svg')).not.toBeInTheDocument()
  })
})
