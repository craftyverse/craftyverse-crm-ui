import { InstitutionTypeSelector } from '@/features/Institutions/components/CreateInstitutionForm/components/InstitutionTypeSelector/InstitutionTypeSelector'
import styles from '@/features/Institutions/components/CreateInstitutionForm/components/InstitutionTypeSelector/InstitutionTypeSelector.module.scss'
import { fireEvent, renderWithProviders, screen } from '@/test'
import { describe, expect, it, vi } from 'vitest'

describe('InstitutionTypeSelector', () => {
  it('renders an unselected institution type and calls onSelect', () => {
    const onSelect = vi.fn()
    const { container } = renderWithProviders(
      <InstitutionTypeSelector
        icon='school'
        isSelected={false}
        onSelect={onSelect}
        subtitle='Primary & Secondary'
        title='School'
      />,
    )

    const selector = screen.getByText('School').closest(`.${styles.container}`)

    expect(selector).not.toHaveClass(styles.active)
    expect(screen.getByText('School')).toHaveClass(styles.title)
    expect(screen.getByText('School')).not.toHaveClass(styles.activeTitle)
    expect(screen.getByText('Primary & Secondary')).toHaveClass(styles.subtitle)
    expect(container.querySelector(`.${styles.icon}`)).not.toHaveClass(styles.activeIcon)

    fireEvent.click(selector as HTMLElement)

    expect(onSelect).toHaveBeenCalledOnce()
  })

  it('applies the selected styles', () => {
    const { container } = renderWithProviders(
      <InstitutionTypeSelector
        icon='landmark'
        isSelected
        onSelect={vi.fn()}
        subtitle='Higher Education'
        title='University'
      />,
    )

    expect(screen.getByText('University').closest(`.${styles.container}`)).toHaveClass(styles.active)
    expect(screen.getByText('University')).toHaveClass(styles.title, styles.activeTitle)
    expect(container.querySelector(`.${styles.icon}`)).toHaveClass(styles.activeIcon)
    expect(container.querySelector(`.${styles.icon} svg`)).toBeInTheDocument()
  })
})
