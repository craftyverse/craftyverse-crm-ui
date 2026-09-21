import { CrmTextInput } from '@/components/controls/CrmInput/CrmTextInput/CrmTextInput'
import { fireEvent, renderWithProviders, screen } from '@/test'
import { describe, expect, it, vi } from 'vitest'

describe('CrmTextInput', () => {
  it('defaults to a text input and uses the requested type', () => {
    const { rerender } = renderWithProviders(<CrmTextInput label='Name' onChange={vi.fn()} value='Ada' />)

    expect(screen.getByLabelText('Name')).toHaveAttribute('type', 'text')

    rerender(<CrmTextInput label='Email' onChange={vi.fn()} type='email' value='ada@example.com' />)

    expect(screen.getByLabelText('Email')).toHaveAttribute('type', 'email')
  })

  it('shows a clear control when the value is set and invokes onClear', () => {
    const onClear = vi.fn()

    renderWithProviders(<CrmTextInput label='Name' onChange={vi.fn()} onClear={onClear} value='Ada' />)

    fireEvent.click(screen.getByRole('button'))

    expect(onClear).toHaveBeenCalledOnce()
  })

  it('does not throw when clearing without an onClear handler', () => {
    renderWithProviders(<CrmTextInput label='Name' onChange={vi.fn()} value='Ada' />)

    expect(() => fireEvent.click(screen.getByRole('button'))).not.toThrow()
  })

  it('hides the clear control when the value is unset', () => {
    renderWithProviders(<CrmTextInput label='Name' onChange={vi.fn()} value={undefined} />)

    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })

  it('hides the clear control when empty, disabled, read-only, or not clearable', () => {
    const { rerender } = renderWithProviders(<CrmTextInput label='Name' onChange={vi.fn()} value='' />)

    expect(screen.queryByRole('button')).not.toBeInTheDocument()

    rerender(<CrmTextInput disabled label='Name' onChange={vi.fn()} value='Ada' />)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()

    rerender(<CrmTextInput label='Name' onChange={vi.fn()} readOnly value='Ada' />)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()

    rerender(<CrmTextInput clearable={false} label='Name' onChange={vi.fn()} value='Ada' />)
    expect(screen.queryByRole('button')).not.toBeInTheDocument()
  })
})
