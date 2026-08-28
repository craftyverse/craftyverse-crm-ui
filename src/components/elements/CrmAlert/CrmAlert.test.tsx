import { CrmAlert } from '@/components/elements/CrmAlert/CrmAlert'
import styles from '@/components/elements/CrmAlert/CrmAlert.module.scss'
import { fireEvent, renderWithProviders, screen } from '@/test'
import { describe, expect, it, vi } from 'vitest'

describe('CrmAlert', () => {
  it('renders the title, subtitle, and children', () => {
    const { container } = renderWithProviders(
      <CrmAlert className='custom-alert' subtitle='Check the institution domain' title='Unable to save' variant='error'>
        Choose another domain.
      </CrmAlert>,
    )

    expect(screen.getByText('Unable to save')).toBeInTheDocument()
    expect(screen.getByText('Check the institution domain')).toBeInTheDocument()
    expect(screen.getByText('Choose another domain.')).toBeInTheDocument()
    expect(container.firstChild).toHaveClass(styles.error, 'custom-alert')
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it.each(['success', 'warning', 'info'] as const)('renders the %s variant', (variant) => {
    const { container } = renderWithProviders(<CrmAlert title={variant} variant={variant} />)

    expect(container.firstChild).toHaveClass(styles[variant])
    expect(screen.queryByText('Choose another domain.')).not.toBeInTheDocument()
  })

  it('applies inline mode and a custom icon', () => {
    const { container } = renderWithProviders(
      <CrmAlert icon='shield' mode='inline' title='Notice' variant='info' />,
    )

    expect(container.firstChild).toHaveClass(styles.inline)
  })

  it('calls onClose from the close control', () => {
    const onClose = vi.fn()

    renderWithProviders(<CrmAlert onClose={onClose} showCloseButton title='Saved' variant='success' />)

    fireEvent.click(screen.getByRole('button').firstElementChild as HTMLElement)

    expect(onClose).toHaveBeenCalledOnce()
  })
})
