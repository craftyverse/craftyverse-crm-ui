import { CrmBaseInput } from '@/components/controls/CrmInput/CrmBaseInput/CrmBaseInput'
import styles from '@/components/controls/CrmInput/CrmBaseInput/CrmBaseInput.module.scss'
import { fireEvent, renderWithProviders, screen } from '@/test'
import { describe, expect, it, vi } from 'vitest'

describe('CrmBaseInput', () => {
  it('associates the label with the input and forwards interaction events', () => {
    const onBlur = vi.fn()
    const onChange = vi.fn()
    const onClick = vi.fn()
    const onFocus = vi.fn()

    renderWithProviders(
      <CrmBaseInput
        label='Email'
        onBlur={onBlur}
        onChange={onChange}
        onClick={onClick}
        onFocus={onFocus}
        placeholder='ada@example.com'
        type='email'
      />,
    )

    const input = screen.getByLabelText('Email')

    fireEvent.focus(input)
    fireEvent.click(input)
    fireEvent.change(input, { target: { value: 'ada@example.com' } })
    fireEvent.blur(input)

    expect(input).toHaveAttribute('type', 'email')
    expect(input).toHaveAttribute('placeholder', 'ada@example.com')
    expect(input).not.toHaveAttribute('aria-describedby')
    expect(onFocus).toHaveBeenCalledOnce()
    expect(onClick).toHaveBeenCalledOnce()
    expect(onChange).toHaveBeenCalledOnce()
    expect(onBlur).toHaveBeenCalledOnce()
  })

  it('uses a custom id, filled variant, layout styles, and adornments', () => {
    renderWithProviders(
      <CrmBaseInput
        borderRadius='8px'
        endAdornment={<span>End</span>}
        height='48px'
        id='email-field'
        label='Email'
        startAdornment={<span>Start</span>}
        type='email'
        variant='filled'
        width='240px'
      />,
    )

    const input = document.getElementById('email-field')
    const inputContainer = input?.parentElement

    expect(input).toHaveAttribute('id', 'email-field')
    expect(inputContainer).toHaveClass(styles.filled)
    expect(inputContainer).toHaveStyle({ borderRadius: '8px', height: '48px' })
    expect(inputContainer?.parentElement).toHaveStyle({ width: '240px' })
    expect(screen.getByText('Start')).toBeInTheDocument()
    expect(screen.getByText('End')).toBeInTheDocument()
  })

  it('exposes the error message to assistive technology', () => {
    renderWithProviders(<CrmBaseInput errorMsg='Enter an email address' label='Email' type='email' />)

    const input = screen.getByLabelText('Email')

    expect(input).toHaveAttribute('aria-invalid', 'true')
    expect(screen.getByRole('alert')).toHaveTextContent('Enter an email address')
    expect(input).toHaveAccessibleDescription('Enter an email address')
  })
})
