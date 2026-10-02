import dropdownStyles from '@/components/elements/CrmActionDropdown/CrmActionDropdown.module.scss'
import { IconContext } from '@/providers/Icon/IconContext'
import { fireEvent, renderWithProviders, screen, within } from '@/test'
import { testIcons } from '@/test/icons'
import type { ComponentProps } from 'react'
import { Route, Routes, useLocation } from 'react-router'
import { describe, expect, it } from 'vitest'
import { FacultyTile } from './FacultyTile'
import styles from './FacultyTile.module.scss'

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

const UnitsDestination = () => <div>Units: {useLocation().pathname}</div>

describe('FacultyTile', () => {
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

  it.each(['faculty-1', 'faculty/north ?#'])('navigates to units for faculty %s', (id) => {
    renderWithProviders(
      <Routes>
        <Route path='/' element={<FacultyTile header={header} contents={{ ...contents, id }} />} />
        <Route path='/units/:facultyId' element={<UnitsDestination />} />
      </Routes>,
    )

    fireEvent.click(screen.getByText('View Units'))

    expect(screen.getByText(`Units: /units/${encodeURIComponent(id)}`)).toBeInTheDocument()
  })
})
