import { CrmNumberInput } from '@/components/controls/CrmInput/CrmNumberInput/CrmNumberInput'
import { fireEvent, renderWithProviders, screen } from '@/test'
import { describe, expect, it, vi } from 'vitest'

describe('CrmNumberInput', () => {
  it('renders a compact numeric field and forwards changes', () => {
    const onChange = vi.fn()

    renderWithProviders(<CrmNumberInput label='Count' onChange={onChange} value={3} />)

    const input = screen.getByLabelText('Count')

    fireEvent.change(input, { target: { value: '8' } })

    expect(input).toHaveAttribute('type', 'number')
    expect(input).toHaveAttribute('placeholder', '')
    expect(input.parentElement?.parentElement).toHaveStyle({ width: '56px' })
    expect(onChange).toHaveBeenCalledOnce()
  })

  it('expands to full width and can be disabled or read-only', () => {
    const { rerender } = renderWithProviders(<CrmNumberInput fullWidth label='Count' onChange={vi.fn()} value={1} />)

    expect(screen.getByLabelText('Count').parentElement?.parentElement).toHaveStyle({ width: '100%' })

    rerender(<CrmNumberInput disabled label='Count' onChange={vi.fn()} value={1} />)
    expect(screen.getByLabelText('Count')).toBeDisabled()

    rerender(<CrmNumberInput label='Count' onChange={vi.fn()} readOnly value={1} />)
    expect(screen.getByLabelText('Count')).toHaveAttribute('readOnly')
  })
})
