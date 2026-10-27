import dropdownStyles from '@/components/elements/CrmActionDropdown/CrmActionDropdown.module.scss'
import { FacultyTile } from '@/features/InstitutionDashboard/pages/ListFacultyPage/components/FacultyTile/FacultyTile'
import styles from '@/features/InstitutionDashboard/pages/ListFacultyPage/components/FacultyTile/FacultyTile.module.scss'
import { IconContext } from '@/providers/Icon/IconContext'
import { fireEvent, renderWithProviders, screen, within } from '@/test'
import { testIcons } from '@/test/icons'
import type { ComponentProps } from 'react'
import { Route, Routes, useLocation } from 'react-router'
import { afterEach, describe, expect, it, vi } from 'vitest'

const contents = {
  id: 'faculty-1',
  title: 'Engineering',
  description: 'Engineering and technology',
  unitCount: 3,
  resourceCount: 12,
}
const header = { icon: 'book' as const, iconColor: '#123456', status: 'active' }

const renderTile = (props: ComponentProps<typeof FacultyTile> = { header, contents }) =>
  renderWithProviders(
    <IconContext
      value={{
        isLoaded: true,
        icons: {
          ...testIcons,
          book: '<symbol viewBox="0 0 24 24"><path data-icon="book" /></symbol>',
          layers: '<symbol viewBox="0 0 24 24"><path data-icon="layers" /></symbol>',
        },
      }}
    >
      <FacultyTile {...props} />
    </IconContext>,
  )

const UnitsDestination = () => {
  const { pathname, search, state } = useLocation()
  const facultyId = new URLSearchParams(search).get('facultyId')
  return (
    <div>
      Units: {pathname} Faculty: {facultyId}
      <output aria-label='Navigation state'>{JSON.stringify(state)}</output>
      <output aria-label='Faculty query'>{new URLSearchParams(search).get('facultyId')}</output>
    </div>
  )
}

describe('FacultyTile', () => {
  afterEach(() => vi.restoreAllMocks())
  it('renders faculty details and distinct unit and resource counts', () => {
    renderTile()

    expect(screen.getByText(contents.title)).toBeInTheDocument()
    expect(screen.getByText(contents.description)).toBeInTheDocument()
    expect(screen.getByText('ACTIVE')).toBeInTheDocument()
    expect(within(screen.getByText('UNITS').parentElement!).getByText('3')).toBeInTheDocument()
    expect(within(screen.getByText('RESOURCES').parentElement!).getByText('12')).toBeInTheDocument()
    expect(screen.getByText('View Units')).toBeInTheDocument()
  })

  it('uses the saved icon and colour', () => {
    const { container } = renderTile()
    const wrapper = container.querySelector(`.${styles.headingIconWrapper}`)!

    expect(wrapper.querySelector('[data-icon="book"]')).toBeInTheDocument()
    expect(wrapper.querySelector('svg')).toHaveAttribute('color', header.iconColor)
    expect(wrapper).toHaveStyle({ '--icon-color': header.iconColor })
  })

  it.each([undefined, '#123456'])('uses the layers fallback without a saved icon (colour: %s)', (iconColor) => {
    const { container } = renderTile({ header: { icon: undefined, iconColor, status: 'draft' }, contents })
    const wrapper = container.querySelector(`.${styles.headingIconWrapper}`)!

    expect(wrapper.querySelector('[data-icon="layers"]')).toBeInTheDocument()
    expect(wrapper.querySelector('svg')).toHaveAttribute('color', 'var(--color-primary-400)')
  })

  it('renders zero counts when there is no description', () => {
    renderTile({ header, contents: { ...contents, description: undefined, unitCount: 0, resourceCount: 0 } })

    expect(screen.getByText(contents.title)).toBeInTheDocument()
    expect(screen.queryByText(contents.description)).not.toBeInTheDocument()
    expect(screen.getAllByText('0')).toHaveLength(2)
  })

  it('shows the available faculty actions when the dropdown is opened', () => {
    const { container } = renderTile()
    expect(screen.queryByText('Edit Faculty')).not.toBeInTheDocument()

    fireEvent.click(container.querySelector(`.${dropdownStyles.iconWrapper} > div`)!)

    for (const label of ['View Details', 'Edit Faculty', 'Delete Faculty']) {
      expect(screen.getByText(label)).toBeInTheDocument()
    }
  })

  it.each(['faculty-1', 'faculty/north ?#'])('navigates immediately using the URL for faculty %s', async (id) => {
    const fetchMock = vi.spyOn(globalThis, 'fetch')
    renderWithProviders(
      <Routes>
        <Route path='/:institutionId'>
          <Route path='faculty' element={<FacultyTile header={header} contents={{ ...contents, id }} />} />
        </Route>
        <Route path='/:institutionId/faculty/units' element={<UnitsDestination />} />
      </Routes>,
      { initialEntries: ['/institution-1/faculty'] },
    )

    fireEvent.click(screen.getByText('View Units'))

    expect(await screen.findByText(`Units: /institution-1/faculty/units Faculty: ${id}`)).toBeInTheDocument()
    expect(fetchMock).not.toHaveBeenCalled()
    expect(screen.getByLabelText('Faculty query').textContent).toBe(id)
    expect(screen.getByLabelText('Navigation state')).toHaveTextContent('null')
  })

  it('does not fetch or navigate without institution context', () => {
    const fetchMock = vi.spyOn(globalThis, 'fetch')
    renderTile()

    fireEvent.click(screen.getByText('View Units'))

    expect(fetchMock).not.toHaveBeenCalled()
    expect(screen.getByText(contents.title)).toBeInTheDocument()
  })
})
