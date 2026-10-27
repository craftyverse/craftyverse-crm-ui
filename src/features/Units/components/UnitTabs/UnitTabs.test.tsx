import { fireEvent, render, screen } from '@/test'
import { describe, expect, it, vi } from 'vitest'
import { UnitTabs } from './UnitTabs'
import styles from './UnitTabs.module.scss'

const tabs = [
  { id: 'all', label: 'All units', count: 12 },
  { id: 'favourites', label: 'Favourites', count: 0 },
] satisfies React.ComponentProps<typeof UnitTabs>['tabs']

describe('UnitTabs', () => {
  it('renders labels and counts, selects the clicked tab, and updates the active style', () => {
    const onChange = vi.fn()
    const { rerender } = render(<UnitTabs tabs={tabs} activeTab='all' onChange={onChange} />)
    const all = screen.getByRole('button', { name: 'All units 12' })
    const favourites = screen.getByRole('button', { name: 'Favourites 0' })
    expect(all).toHaveClass(styles.active)
    expect(favourites).not.toHaveClass(styles.active)
    expect(all).toHaveAttribute('type', 'button')
    fireEvent.click(favourites)
    expect(onChange).toHaveBeenCalledExactlyOnceWith('favourites')
    rerender(<UnitTabs tabs={tabs} activeTab='favourites' onChange={onChange} />)
    expect(all).not.toHaveClass(styles.active)
    expect(favourites).toHaveClass(styles.active)
    fireEvent.click(all)
    expect(onChange).toHaveBeenLastCalledWith('all')
  })

  it('renders no buttons when there are no tabs', () => {
    render(<UnitTabs tabs={[]} activeTab='all' onChange={vi.fn()} />)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })
})
