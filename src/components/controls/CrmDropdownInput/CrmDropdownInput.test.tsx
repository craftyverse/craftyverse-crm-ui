import { CrmDropdownInput } from '@/components/controls/CrmDropdownInput/CrmDropdownInput'
import styles from '@/components/controls/CrmDropdownInput/CrmDropdownInput.module.scss'
import { fireEvent, renderWithProviders, screen, waitFor } from '@/test'
import type { ComponentProps } from 'react'
import { beforeEach, describe, expect, it, vi } from 'vitest'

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

const options = [
  { label: 'University', value: 'university' },
  { label: 'TAFE', value: 'tafe' },
  { label: 'Registered training organisation', value: 'rto' },
]

const renderDropdown = (props: Partial<ComponentProps<typeof CrmDropdownInput>> = {}) =>
  renderWithProviders(
    <CrmDropdownInput
      label='Institution type'
      options={options}
      placeholder='Select an institution type'
      value=''
      {...props}
    />,
  )

describe('CrmDropdownInput', () => {
  beforeEach(() => {
    reduceMotion.mockReturnValue(false)
  })

  it('renders its placeholder while closed', () => {
    const { container } = renderDropdown()
    const chevron = container.querySelector(`.${styles.dropdownChevron}`)

    expect(screen.getByText('Institution type')).toBeInTheDocument()
    expect(screen.getByText('Select an institution type')).toHaveClass(styles.dropdownPlaceholder)
    expect(screen.queryByText('University')).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Select an institution type' })).toHaveAttribute('type', 'button')
    expect(chevron).toBeInTheDocument()
    expect(container.firstElementChild).not.toHaveClass(styles.fullwidth)
  })

  it('renders the selected label and full-width styling', () => {
    const { container } = renderDropdown({ fullWidth: true, value: 'university' })

    expect(screen.getByText('University')).not.toHaveClass(styles.dropdownPlaceholder)
    expect(screen.queryByText('Select an institution type')).not.toBeInTheDocument()
    expect(container.firstElementChild).toHaveClass(styles.fullwidth)
  })

  it('opens its options and reports a selection before closing', async () => {
    const onChange = vi.fn()
    renderDropdown({ onChange })

    fireEvent.click(screen.getByRole('button', { name: 'Select an institution type' }))

    expect(screen.getByText('University')).toBeInTheDocument()
    expect(screen.getByText('TAFE')).toBeInTheDocument()
    expect(screen.getByText('Registered training organisation')).toBeInTheDocument()

    fireEvent.click(screen.getByText('TAFE'))

    expect(onChange).toHaveBeenCalledOnce()
    expect(onChange).toHaveBeenCalledWith('tafe')
    await waitFor(() => expect(screen.queryByText('TAFE')).not.toBeInTheDocument())
  })

  it('can close the options from the trigger without making a selection', async () => {
    renderDropdown()

    const trigger = screen.getByRole('button', { name: 'Select an institution type' })
    fireEvent.click(trigger)
    expect(screen.getByText('University')).toBeInTheDocument()

    fireEvent.click(trigger)

    await waitFor(() => expect(screen.queryByText('University')).not.toBeInTheDocument())
  })

  it('supports selecting an option without an onChange handler', async () => {
    reduceMotion.mockReturnValue(true)
    const { container } = renderDropdown()

    fireEvent.click(screen.getByRole('button', { name: 'Select an institution type' }))

    await waitFor(() =>
      expect(container.querySelector(`.${styles.dropdownChevron}`)).toHaveStyle({ transform: 'rotate(180deg)' }),
    )

    fireEvent.click(screen.getByText('University'))

    await waitFor(() => expect(screen.queryByText('University')).not.toBeInTheDocument())
  })
})
