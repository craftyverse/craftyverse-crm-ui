import buttonStyles from '@/components/controls/CrmButton/CrmButton.module.scss'
import { CrmStatusModal } from '@/components/elements/CrmStatusModal/CrmStatusModal'
import styles from '@/components/elements/CrmStatusModal/CrmStatusModal.module.scss'
import { IconContext } from '@/providers/Icon/IconContext'
import { CrmModalManagerContext } from '@/providers/Modal/CrmModalManagerContext'
import { fireEvent, renderWithProviders, screen } from '@/test'
import { testIcons } from '@/test/icons'
import type { ComponentProps } from 'react'
import { describe, expect, it, vi } from 'vitest'

type StatusModalProps = ComponentProps<typeof CrmStatusModal>

const renderModal = (overrides: Partial<StatusModalProps> = {}) => {
  const closeModal = vi.fn()
  const primaryClick = vi.fn()
  const secondaryClick = vi.fn()
  const props: StatusModalProps = {
    variant: 'warning',
    icon: 'alert-circle',
    title: 'Discard changes?',
    description: 'Your unsaved changes will be lost.',
    primaryCta: { label: 'Discard', onClick: primaryClick },
    secondaryCta: { label: 'Keep editing', onClick: secondaryClick },
    canClose: true,
    children: null,
    ...overrides,
  }

  const result = renderWithProviders(
    <CrmModalManagerContext value={{ activeModal: null, setActiveModal: vi.fn(), closeModal }}>
      <IconContext
        value={{
          isLoaded: true,
          icons: {
            ...testIcons,
            'alert-circle':
              '<symbol id="alert-circle" viewBox="0 0 24 24"><path data-icon="alert-circle" d="M12 8v4" /></symbol>',
          },
        }}
      >
        <CrmStatusModal {...props} />
      </IconContext>
    </CrmModalManagerContext>,
  )

  return { ...result, closeModal, primaryClick, secondaryClick }
}

describe('CrmStatusModal', () => {
  it('renders the supplied title, description, icon, and dialog width', () => {
    const { container } = renderModal()

    expect(screen.getByText('Discard changes?')).toBeInTheDocument()
    expect(screen.getByText('Your unsaved changes will be lost.')).toBeInTheDocument()
    expect(screen.getByRole('dialog')).toHaveStyle({ width: '480px' })
    expect(container.querySelector(`.${styles.statusIcon} [data-icon="alert-circle"]`)).toBeInTheDocument()
  })

  it.each([
    ['success', 'success', styles.successWrapper, buttonStyles.success],
    ['warning', 'warning', styles.warningWrapper, buttonStyles.warning],
    ['alert', 'danger', styles.alertWrapper, buttonStyles.alert],
  ] as const)('uses the %s variant for the icon and primary button', (variant, palette, wrapperClass, buttonClass) => {
    const { container } = renderModal({ variant })
    const icon = container.querySelector(`.${styles.statusIcon}`)

    expect(icon).toHaveAttribute('color', `var(--color-${palette}-600)`)
    expect(icon?.parentElement).toHaveClass(wrapperClass)
    expect(screen.getByRole('button', { name: 'Discard' })).toHaveClass(buttonStyles.filled, buttonClass)
  })

  it('calls only the primary CTA handler when the primary button is clicked', () => {
    const { primaryClick, secondaryClick, closeModal } = renderModal()

    fireEvent.click(screen.getByRole('button', { name: 'Discard' }))

    expect(primaryClick).toHaveBeenCalledOnce()
    expect(secondaryClick).not.toHaveBeenCalled()
    expect(closeModal).not.toHaveBeenCalled()
  })

  it('calls only the secondary CTA handler when the secondary button is clicked', () => {
    const { primaryClick, secondaryClick, closeModal } = renderModal()

    fireEvent.click(screen.getByRole('button', { name: 'Keep editing' }))

    expect(secondaryClick).toHaveBeenCalledOnce()
    expect(primaryClick).not.toHaveBeenCalled()
    expect(closeModal).not.toHaveBeenCalled()
  })

  it.each(['warning', 'alert'] as const)(
    'omits the secondary button for %s when no secondary CTA is supplied',
    (variant) => {
      const { container } = renderModal({ variant, secondaryCta: undefined })
      const ctas = container.querySelector(`.${styles.ctaArray}`)

      expect(ctas?.children).toHaveLength(1)
      expect(ctas?.firstElementChild).toBe(screen.getByRole('button', { name: 'Discard' }))
      expect(screen.queryByRole('button', { name: 'Keep editing' })).not.toBeInTheDocument()
    },
  )

  it('shows only the primary CTA for success even when a secondary CTA is supplied', () => {
    renderModal({ variant: 'success' })

    expect(screen.getByRole('button', { name: 'Discard' })).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Keep editing' })).not.toBeInTheDocument()
  })

  it.each([true, false])('respects canClose=%s for the close button and backdrop', (canClose) => {
    const { closeModal, primaryClick, secondaryClick } = renderModal({ canClose })

    fireEvent.click(screen.getByRole('button', { name: 'Close modal' }))
    expect(closeModal).toHaveBeenCalledTimes(canClose ? 1 : 0)

    fireEvent.click(screen.getByRole('dialog').parentElement!)
    expect(closeModal).toHaveBeenCalledTimes(canClose ? 2 : 0)
    expect(primaryClick).not.toHaveBeenCalled()
    expect(secondaryClick).not.toHaveBeenCalled()
  })

  it('does not dismiss when dialog content is clicked', () => {
    const { closeModal } = renderModal()

    fireEvent.click(screen.getByText('Discard changes?'))

    expect(closeModal).not.toHaveBeenCalled()
  })

  it('supports omitting the description', () => {
    renderModal({ description: undefined })

    expect(screen.getByText('Discard changes?')).toBeInTheDocument()
    expect(screen.queryByText('Your unsaved changes will be lost.')).not.toBeInTheDocument()
  })
})
