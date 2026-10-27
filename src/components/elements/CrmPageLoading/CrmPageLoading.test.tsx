import { render, screen } from '@/test'
import { describe, expect, it } from 'vitest'
import { CrmPageLoading } from './CrmPageLoading'
import styles from './CrmPageLoading.module.scss'

describe('CrmPageLoading', () => {
  it('renders an accessible indeterminate loading indicator inside the page container', () => {
    const { container } = render(<CrmPageLoading />)
    const progress = screen.getByRole('progressbar', { name: 'Loading' })
    expect(container.firstElementChild).toHaveClass(styles.container)
    expect(container.firstElementChild).toContainElement(progress)
    expect(progress).not.toHaveAttribute('aria-valuenow')
  })
})
