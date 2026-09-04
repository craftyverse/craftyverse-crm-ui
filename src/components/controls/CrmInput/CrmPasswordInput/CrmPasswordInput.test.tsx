import { CrmPasswordInput } from '@/components/controls/CrmInput/CrmPasswordInput/CrmPasswordInput'
import { fireEvent, renderWithProviders, screen } from '@/test'
import { describe, expect, it, vi } from 'vitest'

describe('CrmPasswordInput', () => {
  it('toggles password visibility', () => {
    renderWithProviders(<CrmPasswordInput label='Password' onChange={vi.fn()} value='secret' />)

    const input = screen.getByLabelText('Password')

    expect(input).toHaveAttribute('type', 'password')

    fireEvent.click(screen.getByRole('button', { name: 'Show password' }))

    expect(input).toHaveAttribute('type', 'text')
    expect(screen.getByRole('button', { name: 'Hide password' })).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: 'Hide password' }))

    expect(input).toHaveAttribute('type', 'password')
  })

  it('does not render a visibility toggle when disabled or read-only', () => {
    const { rerender } = renderWithProviders(
      <CrmPasswordInput disabled label='Password' onChange={vi.fn()} value='secret' />,
    )

    expect(screen.queryByRole('button', { name: 'Show password' })).not.toBeInTheDocument()

    rerender(<CrmPasswordInput label='Password' onChange={vi.fn()} readOnly value='secret' />)

    expect(screen.queryByRole('button', { name: 'Show password' })).not.toBeInTheDocument()
  })
})
