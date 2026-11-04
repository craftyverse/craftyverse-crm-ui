import { CrmPageLoading } from '@/components/elements/CrmPageLoading/CrmPageLoading'
import styles from '@/components/elements/CrmPageLoading/CrmPageLoading.module.scss'
import { render, screen } from '@/test'
import { describe, expect, it } from 'vitest'

describe('CrmPageLoading', () => {
  it('renders an accessible indeterminate loading indicator inside the page container', () => {
    const { container } = render(<CrmPageLoading />)
    const progress = screen.getByRole('progressbar', { name: 'Loading' })
    expect(container.firstElementChild).toHaveClass(styles.container)
    expect(container.firstElementChild).toContainElement(progress)
    expect(progress).not.toHaveAttribute('aria-valuenow')
  })
})
