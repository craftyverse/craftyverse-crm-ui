import { CrmButton } from '@/components/controls/CrmButton/CrmButton'
import styles from '@/components/controls/CrmButton/CrmButton.module.scss'
import { fireEvent, renderWithProviders, screen, waitFor } from '@/test'
import type { ComponentProps } from 'react'
import { describe, expect, it, vi } from 'vitest'

const { reduceMotion } = vi.hoisted(() => ({
  reduceMotion: vi.fn(() => false),
}))

vi.mock('framer-motion', async (importOriginal) => {
  const actual = await importOriginal<typeof import('framer-motion')>()

  return {
    ...actual,
    useReducedMotion: () => reduceMotion(),
  }
})

const renderButton = (props: Partial<ComponentProps<typeof CrmButton>> = {}) =>
  renderWithProviders(
    <CrmButton buttonColor='primary' buttonSize='medium' type='button' {...props}>
      {props.children ?? 'Save'}
    </CrmButton>,
  )

const boundingRect = {
  bottom: 40,
  height: 40,
  left: 0,
  right: 100,
  toJSON: () => ({}),
  top: 0,
  width: 100,
  x: 0,
  y: 0,
} satisfies DOMRect

describe('CrmButton', () => {
  it('renders the label and calls click, focus, and blur handlers', () => {
    const onBlur = vi.fn()
    const onClick = vi.fn()
    const onFocus = vi.fn()

    renderButton({ onBlur, onClick, onFocus, type: 'submit' })

    const button = screen.getByRole('button', { name: 'Save' })

    fireEvent.focus(button)
    fireEvent.click(button)
    fireEvent.blur(button)

    expect(button).toHaveAttribute('type', 'submit')
    expect(onFocus).toHaveBeenCalledOnce()
    expect(onClick).toHaveBeenCalledOnce()
    expect(onBlur).toHaveBeenCalledOnce()
  })

  it.each([
    ['small', styles.small],
    ['medium', styles.medium],
    ['large', styles.large],
  ] as const)('applies the %s size class', (buttonSize, sizeClass) => {
    renderButton({ buttonSize })

    expect(screen.getByRole('button', { name: 'Save' })).toHaveClass(sizeClass)
  })

  it('applies filled, outlined, disabled, and full-width classes', () => {
    const { rerender } = renderButton({ fullWidth: true, variant: 'filled' })

    expect(screen.getByRole('button', { name: 'Save' })).toHaveClass(styles.filled)
    expect(screen.getByRole('button', { name: 'Save' })).toHaveClass(styles.fullWidth)

    rerender(
      <CrmButton buttonColor='primary' buttonSize='medium' disabled type='button' variant='outlined'>
        Save
      </CrmButton>,
    )

    expect(screen.getByRole('button', { name: 'Save' })).toHaveClass(styles.outlined)
    expect(screen.getByRole('button', { name: 'Save' })).toHaveClass(styles.disabled)
  })

  it('applies the secondary colour class', () => {
    renderButton({ buttonColor: 'secondary' })

    expect(screen.getByRole('button', { name: 'Save' })).toHaveClass(styles.secondary)
  })

  it('accepts a custom width while allowing fullWidth to take precedence', () => {
    const { rerender } = renderButton({ width: 320 })

    expect(screen.getByRole('button', { name: 'Save' })).toHaveStyle({ width: '320px' })

    rerender(
      <CrmButton buttonColor='primary' buttonSize='medium' fullWidth type='button' width='20rem'>
        Save
      </CrmButton>,
    )

    expect(screen.getByRole('button', { name: 'Save' })).toHaveClass(styles.fullWidth)
    expect(screen.getByRole('button', { name: 'Save' })).not.toHaveStyle({ width: '20rem' })
  })

  it('renders start and end adornments and forwards className to the label', () => {
    renderButton({
      className: 'custom-label',
      endAdornment: <span>End</span>,
      startAdornment: <span>Start</span>,
    })

    expect(screen.getByText('Start')).toBeInTheDocument()
    expect(screen.getByText('End')).toBeInTheDocument()
    expect(screen.getByText('Save')).toHaveClass('custom-label')
  })

  it('disables the button while loading and shows a sized progress indicator', () => {
    renderButton({ buttonSize: 'small', isLoading: true })

    expect(screen.getByRole('button')).toBeDisabled()
    expect(screen.getByRole('progressbar', { name: 'Loading' })).toHaveStyle({ height: '16px', width: '16px' })
    expect(screen.queryByText('Save')).not.toBeInTheDocument()
  })

  it('does not fire onClick when disabled', () => {
    const onClick = vi.fn()

    renderButton({ disabled: true, onClick })

    fireEvent.click(screen.getByRole('button', { name: 'Save' }))

    expect(screen.getByRole('button', { name: 'Save' })).toBeDisabled()
    expect(onClick).not.toHaveBeenCalled()
  })

  it('creates a ripple on pointer down', async () => {
    renderButton()

    const button = screen.getByRole('button', { name: 'Save' })
    vi.spyOn(button, 'getBoundingClientRect').mockReturnValue(boundingRect)

    fireEvent.pointerDown(button, { clientX: 10, clientY: 8 })

    const ripple = button.querySelector('[aria-hidden="true"]') as HTMLElement

    expect(ripple).toBeInTheDocument()
    expect(ripple).toHaveStyle({ width: '200px', height: '200px' })

    await waitFor(() => expect(button.querySelector('[aria-hidden="true"]')).not.toBeInTheDocument(), {
      timeout: 2000,
    })
  })

  it('does not create a ripple while disabled, loading, or when motion is reduced', () => {
    const { rerender } = renderButton({ disabled: true })
    fireEvent.pointerDown(screen.getByRole('button', { name: 'Save' }))
    expect(screen.getByRole('button', { name: 'Save' }).querySelector('[aria-hidden="true"]')).not.toBeInTheDocument()

    rerender(
      <CrmButton buttonColor='primary' buttonSize='large' isLoading type='button'>
        Save
      </CrmButton>,
    )
    fireEvent.pointerDown(screen.getByRole('button'))
    expect(screen.getByRole('button').querySelector('[aria-hidden="true"]')).not.toBeInTheDocument()

    reduceMotion.mockReturnValue(true)
    rerender(
      <CrmButton buttonColor='primary' buttonSize='medium' type='button'>
        Save
      </CrmButton>,
    )
    fireEvent.pointerDown(screen.getByRole('button', { name: 'Save' }))
    expect(screen.getByRole('button', { name: 'Save' }).querySelector('[aria-hidden="true"]')).not.toBeInTheDocument()
    reduceMotion.mockReturnValue(false)
  })
})
