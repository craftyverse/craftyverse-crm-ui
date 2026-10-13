import { InstitutionOnboardingTypeSelector } from '@/features/InstitutionOnboarding/pages/CreateInstitutionOnboardingPage/Components/InstitutionOnboardingTypeSelector/InstitutionOnboardingTypeSelector'
import styles from '@/features/InstitutionOnboarding/pages/CreateInstitutionOnboardingPage/Components/InstitutionOnboardingTypeSelector/InstitutionOnboardingTypeSelector.module.scss'
import { fireEvent, renderWithProviders, screen } from '@/test'
import { describe, expect, it, vi } from 'vitest'

describe('InstitutionOnboardingTypeSelector', () => {
  it('shows the option and calls onSelect when clicked', () => {
    const onSelect = vi.fn()
    renderWithProviders(
      <InstitutionOnboardingTypeSelector
        icon='school'
        title='School'
        subtitle='Primary & Secondary'
        isSelected={false}
        onSelect={onSelect}
      />,
    )
    expect(screen.getByText('Primary & Secondary')).toBeInTheDocument()
    fireEvent.click(screen.getByText('School'))
    expect(onSelect).toHaveBeenCalledOnce()
  })

  it('updates its selected appearance from the isSelected prop', () => {
    const props = { icon: 'school' as const, title: 'School', subtitle: 'Primary & Secondary', onSelect: vi.fn() }
    const { rerender } = renderWithProviders(<InstitutionOnboardingTypeSelector {...props} isSelected={false} />)
    expect(screen.getByText('School')).not.toHaveClass(styles.activeTitle)
    rerender(<InstitutionOnboardingTypeSelector {...props} isSelected />)
    expect(screen.getByText('School')).toHaveClass(styles.activeTitle)
    rerender(<InstitutionOnboardingTypeSelector {...props} isSelected={false} />)
    expect(screen.getByText('School')).not.toHaveClass(styles.activeTitle)
    expect(props.onSelect).not.toHaveBeenCalled()
  })
})
