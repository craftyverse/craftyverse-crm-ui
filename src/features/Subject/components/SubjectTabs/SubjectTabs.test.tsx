import { SubjectTabs } from '@/features/Subject/components/SubjectTabs/SubjectTabs'
import styles from '@/features/Subject/components/SubjectTabs/SubjectTabs.module.scss'
import { fireEvent, render, screen } from '@/test'
import { describe, expect, it, vi } from 'vitest'

const tabs = [
  { id: 'all', label: 'All units', count: 12 },
  { id: 'favourites', label: 'Favourites', count: 0 },
] satisfies React.ComponentProps<typeof SubjectTabs>['tabs']

describe('SubjectTabs', () => {
  it('renders labels and counts, selects the clicked tab, and updates the active style', () => {
    const onChange = vi.fn()
    const { rerender } = render(<SubjectTabs tabs={tabs} activeTab='all' onChange={onChange} />)
    const all = screen.getByRole('button', { name: 'All units 12' })
    const favourites = screen.getByRole('button', { name: 'Favourites 0' })
    expect(all).toHaveClass(styles.active)
    expect(favourites).not.toHaveClass(styles.active)
    expect(all).toHaveAttribute('type', 'button')
    fireEvent.click(favourites)
    expect(onChange).toHaveBeenCalledExactlyOnceWith('favourites')
    rerender(<SubjectTabs tabs={tabs} activeTab='favourites' onChange={onChange} />)
    expect(all).not.toHaveClass(styles.active)
    expect(favourites).toHaveClass(styles.active)
    fireEvent.click(all)
    expect(onChange).toHaveBeenLastCalledWith('all')
  })

  it('renders no buttons when there are no tabs', () => {
    render(<SubjectTabs tabs={[]} activeTab='all' onChange={vi.fn()} />)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })
})
