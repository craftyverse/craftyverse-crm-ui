import { CrmTextareaInput } from '@/components/controls/CrmTextareaInput/CrmTextareaInput'
import { fireEvent, renderWithProviders, screen } from '@/test'
import { createRef } from 'react'
import { describe, expect, it, vi } from 'vitest'

describe('CrmTextareaInput', () => {
  it('creates unique IDs and associates labels with optional fields', () => {
    renderWithProviders(
      <>
        <CrmTextareaInput label='Description' />
        <CrmTextareaInput label='Notes' />
      </>,
    )
    const description = screen.getByRole('textbox', { name: 'Description' })
    const notes = screen.getByRole('textbox', { name: 'Notes' })
    expect(description.id).toBeTruthy()
    expect(notes.id).not.toBe(description.id)
    expect(description).not.toBeRequired()
    expect(description).not.toHaveAttribute('aria-invalid')
    expect(description).not.toHaveAttribute('aria-describedby')
    expect(screen.queryByText('*')).not.toBeInTheDocument()
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })

  it('supports an explicit ID, required marker, width and native textarea attributes', () => {
    renderWithProviders(
      <CrmTextareaInput
        label='Description'
        id='description'
        required
        width={320}
        name='description'
        placeholder='Enter details'
        rows={6}
        maxLength={200}
        disabled
      />,
    )
    const textarea = screen.getByRole('textbox', { name: 'Description' })
    expect(textarea).toHaveAttribute('id', 'description')
    expect(textarea).toHaveAttribute('name', 'description')
    expect(textarea).toHaveAttribute('rows', '6')
    expect(textarea).toHaveAttribute('maxlength', '200')
    expect(textarea).toHaveAttribute('placeholder', 'Enter details')
    expect(textarea).toHaveValue('')
    expect(textarea).toBeRequired()
    expect(textarea).toBeDisabled()
    expect(screen.getByText('*')).toHaveAttribute('aria-hidden', 'true')
    expect(textarea.parentElement).toHaveStyle({ width: '320px' })
  })

  it('allows an accessible name without a visible label', () => {
    const { container } = renderWithProviders(
      <CrmTextareaInput aria-label='Notes' required readOnly defaultValue='Existing notes' />,
    )
    expect(container.querySelector('label')).toBeNull()
    expect(screen.queryByText('*')).not.toBeInTheDocument()
    expect(screen.getByRole('textbox', { name: 'Notes' })).toHaveValue('Existing notes')
    expect(screen.getByRole('textbox')).toHaveAttribute('readonly')
  })

  it('forwards refs and native events and reflects controlled value updates', () => {
    const ref = createRef<HTMLTextAreaElement>()
    const onChange = vi.fn()
    const onBlur = vi.fn()
    const onFocus = vi.fn()
    const { rerender } = renderWithProviders(
      <CrmTextareaInput
        ref={ref}
        label='Notes'
        value='Original'
        onChange={onChange}
        onBlur={onBlur}
        onFocus={onFocus}
      />,
    )
    const textarea = screen.getByRole('textbox', { name: 'Notes' })
    expect(ref.current).toBe(textarea)
    ref.current?.focus()
    expect(textarea).toHaveFocus()
    expect(onFocus).toHaveBeenCalledOnce()
    fireEvent.change(textarea, { target: { value: 'First line\nSecond line' } })
    expect(onChange).toHaveBeenCalledOnce()
    fireEvent.blur(textarea)
    expect(onBlur).toHaveBeenCalledOnce()
    rerender(<CrmTextareaInput label='Notes' value={'First line\nSecond line'} onChange={onChange} />)
    expect(textarea).toHaveValue('First line\nSecond line')
  })

  it('links an error to the generated ID', () => {
    renderWithProviders(<CrmTextareaInput label='Notes' errorMsg={<strong>Enter notes</strong>} />)
    const textarea = screen.getByRole('textbox', { name: 'Notes' })
    expect(screen.getByRole('alert')).toHaveAttribute('id', `${textarea.id}-error`)
    expect(textarea).toHaveAttribute('aria-describedby', `${textarea.id}-error`)
    expect(textarea).toHaveAccessibleDescription('Enter notes')
    expect(textarea).toHaveAttribute('aria-invalid', 'true')
  })

  it('preserves caller accessibility attributes when an error appears and clears', () => {
    const { rerender } = renderWithProviders(
      <CrmTextareaInput label='Notes' id='notes' aria-describedby='hint' aria-invalid='grammar' />,
    )
    const textarea = screen.getByRole('textbox', { name: 'Notes' })
    expect(textarea).toHaveAttribute('aria-invalid', 'grammar')
    expect(textarea).toHaveAttribute('aria-describedby', 'hint')
    rerender(
      <CrmTextareaInput label='Notes' id='notes' aria-describedby='hint' aria-invalid={false} errorMsg='Enter notes' />,
    )
    expect(textarea).toHaveAttribute('aria-describedby', 'hint notes-error')
    expect(textarea).toHaveAttribute('aria-invalid', 'true')
    rerender(<CrmTextareaInput label='Notes' id='notes' aria-describedby='hint' aria-invalid={false} />)
    expect(textarea).toHaveAttribute('aria-describedby', 'hint')
    expect(textarea).toHaveAttribute('aria-invalid', 'false')
    expect(screen.queryByRole('alert')).not.toBeInTheDocument()
  })
})
