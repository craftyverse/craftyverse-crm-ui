import badgeStyles from '@/components/elements/CrmStatusBadge/CrmStatusBadge.module.scss'
import { InstitutionSwitcherRow } from '@/features/InstitutionDashboard/components/InstitutionSwitcherRow/InstitutionSwitcherRow'
import styles from '@/features/InstitutionDashboard/components/InstitutionSwitcherRow/InstitutionSwitcherRow.module.scss'
import { fireEvent, renderWithProviders, screen } from '@/test'
import { describe, expect, it, vi } from 'vitest'

describe('InstitutionSwitcherRow', () => {
  it('renders institution details and invokes selection when its contents are clicked', () => {
    const onClick = vi.fn()
    renderWithProviders(
      <InstitutionSwitcherRow
        name='Sydney University'
        logo='/sydney.svg'
        type='university'
        location={{ city: 'Sydney', state: 'NSW' }}
        status='active'
        isActive
        onClick={onClick}
      />,
    )
    expect(screen.getByRole('img', { name: 'Sydney University logo' })).toHaveAttribute('src', '/sydney.svg')
    expect(screen.getByText('University')).toBeInTheDocument()
    expect(screen.getByText('Sydney, NSW')).toBeInTheDocument()
    expect(screen.getByLabelText('Active institution')).toBeInTheDocument()
    fireEvent.click(screen.getByText('Sydney University'))
    expect(onClick).toHaveBeenCalledTimes(1)
    fireEvent.click(screen.getByText('ACTIVE'))
    expect(onClick).toHaveBeenCalledTimes(2)
  })

  it('renders the fallback icon and draft styling when optional details are absent', () => {
    const { container } = renderWithProviders(<InstitutionSwitcherRow isActive={false} />)
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
    expect(container.querySelector(`.${styles.headingIcon} svg`)).toBeInTheDocument()
    expect(container.querySelector(`.${badgeStyles.draft}`)).toBeEmptyDOMElement()
    expect(screen.queryByLabelText('Active institution')).not.toBeInTheDocument()
    expect(() => fireEvent.click(container.querySelector(`.${styles.container}`)!)).not.toThrow()
  })
})
