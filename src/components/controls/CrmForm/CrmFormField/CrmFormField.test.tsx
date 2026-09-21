import { CrmFormField } from '@/components/controls/CrmForm/CrmFormField/CrmFormField'
import { fireEvent, renderWithProviders, screen, waitFor } from '@/test'
import { useForm, useWatch } from 'react-hook-form'
import { describe, expect, it, vi } from 'vitest'

type FormValues = {
  email: string
  password: string
  count: number | null
}

const TextFieldHarness = ({ disabled, fullWidth }: { disabled?: boolean; fullWidth?: boolean }) => {
  const methods = useForm<FormValues>({
    defaultValues: { email: 'ada@example.com' },
  })

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault()
        void methods.handleSubmit(() => undefined)(event)
      }}
    >
      <CrmFormField
        control={methods.control}
        disabled={disabled}
        fullWidth={fullWidth}
        inputProps={{ label: 'Email', width: 220 }}
        name='email'
        rules={{ required: 'Enter an email address' }}
        variant='text'
      />
      <button type='submit'>Save</button>
    </form>
  )
}

const PasswordFieldHarness = ({ fullWidth }: { fullWidth?: boolean }) => {
  const { control } = useForm<FormValues>({
    defaultValues: { password: 'secret' },
  })

  return (
    <CrmFormField
      control={control}
      fullWidth={fullWidth}
      inputProps={{ label: 'Password', width: 180 }}
      name='password'
      variant='password'
    />
  )
}

const NumberFieldHarness = () => {
  const { control } = useForm<FormValues>({
    defaultValues: { count: 2 },
  })
  const count = useWatch({ control, name: 'count' })

  return (
    <>
      <CrmFormField control={control} fullWidth inputProps={{ label: 'Count' }} name='count' variant='number' />
      <span data-testid='count-value'>{JSON.stringify(count)}</span>
    </>
  )
}

describe('CrmFormField', () => {
  it('clears a text field through the managed onClear handler', () => {
    renderWithProviders(<TextFieldHarness />)

    const input = screen.getByLabelText('Email')

    expect(input).toHaveValue('ada@example.com')

    fireEvent.click(screen.getByRole('button', { name: '' }))

    expect(input).toHaveValue('')
  })

  it('renders validation errors and can stretch to full width', async () => {
    renderWithProviders(<TextFieldHarness fullWidth />)

    const input = screen.getByLabelText('Email')

    expect(input).toBeRequired()
    expect(screen.getByText('*')).toHaveAttribute('aria-hidden', 'true')

    fireEvent.change(input, { target: { value: '' } })
    fireEvent.submit(screen.getByRole('button', { name: 'Save' }).closest('form') as HTMLFormElement)

    await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent('Enter an email address'))
    expect(input.parentElement?.parentElement).toHaveStyle({ width: '100%' })
  })

  it('disables a text field when requested', () => {
    renderWithProviders(<TextFieldHarness disabled />)

    expect(screen.getByLabelText('Email')).toBeDisabled()
  })

  it('renders text and password fields without input props', () => {
    const BareFields = ({ variant }: { variant: 'text' | 'password' }) => {
      const { control } = useForm<{ email: string | null; password: string | null }>({
        defaultValues: { email: null, password: null },
      })

      return variant === 'text' ? (
        <CrmFormField control={control} name='email' variant='text' />
      ) : (
        <CrmFormField control={control} name='password' variant='password' />
      )
    }

    const { rerender } = renderWithProviders(<BareFields variant='text' />)

    expect(document.querySelector('input')).toHaveValue('')

    rerender(<BareFields variant='password' />)

    expect(document.querySelector('input')).toHaveAttribute('type', 'password')
    expect(document.querySelector('input')).toHaveValue('')
  })

  it('uses the configured width for a password field', () => {
    renderWithProviders(<PasswordFieldHarness />)

    expect(screen.getByLabelText('Password')).toHaveAttribute('type', 'password')
    expect(screen.getByLabelText('Password')).not.toBeRequired()
    expect(screen.getByLabelText('Password').parentElement?.parentElement).toHaveStyle({ width: '180px' })
  })

  it('converts numeric input values and empty strings', () => {
    renderWithProviders(<NumberFieldHarness />)

    const input = screen.getByLabelText('Count')

    expect(input).toHaveAttribute('type', 'number')
    expect(input).toHaveValue(2)
    expect(input.parentElement?.parentElement).toHaveStyle({ width: '100%' })

    fireEvent.change(input, { target: { value: '' } })
    expect(screen.getByTestId('count-value')).toHaveTextContent('null')

    fireEvent.change(input, { target: { value: '9' } })
    expect(screen.getByTestId('count-value')).toHaveTextContent('9')
  })
})

const TextareaHarness = ({
  onSubmit,
  disabled = false,
}: {
  onSubmit: (values: { description: string }) => void
  disabled?: boolean
}) => {
  const { control, handleSubmit, reset } = useForm({
    defaultValues: { description: '' },
    mode: 'onBlur',
  })
  return (
    <form noValidate onSubmit={handleSubmit(onSubmit)}>
      <CrmFormField
        variant='textarea'
        name='description'
        control={control}
        disabled={disabled}
        fullWidth
        rules={{ required: 'Enter a description' }}
        inputProps={{
          label: 'Description',
          placeholder: 'Enter details',
          id: 'description',
          'aria-describedby': 'description-hint',
        }}
      />
      <span id='description-hint'>Include relevant details</span>
      <button type='submit'>Save</button>
      <button type='button' onClick={() => reset()}>
        Reset
      </button>
    </form>
  )
}

describe('CrmFormField textarea', () => {
  it('validates on blur, focuses invalid fields, submits multiline text, and resets', async () => {
    const onSubmit = vi.fn()
    renderWithProviders(<TextareaHarness onSubmit={onSubmit} />)
    const textarea = screen.getByRole('textbox', { name: 'Description' })
    expect(textarea.tagName).toBe('TEXTAREA')
    expect(textarea).toHaveValue('')
    expect(textarea).toHaveAttribute('placeholder', 'Enter details')
    expect(textarea).toBeRequired()
    expect(textarea.parentElement).toHaveStyle({ width: '100%' })

    fireEvent.blur(textarea)
    await waitFor(() => expect(screen.getByRole('alert')).toHaveTextContent('Enter a description'))
    expect(textarea).toHaveAttribute('aria-invalid', 'true')
    expect(textarea).toHaveAttribute('aria-describedby', 'description-hint description-error')

    fireEvent.submit(screen.getByRole('button', { name: 'Save' }).closest('form')!)
    await waitFor(() => expect(textarea).toHaveFocus())
    expect(onSubmit).not.toHaveBeenCalled()

    fireEvent.change(textarea, { target: { value: 'First line\nSecond line' } })
    fireEvent.submit(screen.getByRole('button', { name: 'Save' }).closest('form')!)
    await waitFor(() => expect(onSubmit).toHaveBeenCalled())
    expect(onSubmit.mock.calls[0][0]).toEqual({ description: 'First line\nSecond line' })
    expect(textarea).toHaveAttribute('aria-describedby', 'description-hint')

    fireEvent.click(screen.getByRole('button', { name: 'Reset' }))
    await waitFor(() => expect(textarea).toHaveValue(''))
  })

  it('disables the native textarea', () => {
    renderWithProviders(<TextareaHarness onSubmit={vi.fn()} disabled />)
    expect(screen.getByRole('textbox', { name: 'Description' })).toBeDisabled()
  })
})

const OptionalTextareaHarness = ({
  bare = false,
  required,
}: {
  bare?: boolean
  required?: boolean | { value: boolean; message: string }
}) => {
  const { control } = useForm<{ description: string | null }>({ defaultValues: { description: null } })
  return (
    <CrmFormField
      control={control}
      name='description'
      variant='textarea'
      rules={required === undefined ? undefined : { required }}
      inputProps={bare ? undefined : { label: 'Description', width: 280 }}
    />
  )
}

describe('CrmFormField textarea options', () => {
  it('normalizes a null value and respects a configured width', () => {
    renderWithProviders(<OptionalTextareaHarness />)
    const textarea = screen.getByRole('textbox', { name: 'Description' })
    expect(textarea).toHaveValue('')
    expect(textarea.parentElement).toHaveStyle({ width: '280px' })
    expect(textarea).not.toBeRequired()
    fireEvent.change(textarea, { target: { value: 'Notes' } })
    expect(textarea).toHaveValue('Notes')
  })

  it('works without input props or a configured width', () => {
    renderWithProviders(<OptionalTextareaHarness bare />)
    const textarea = screen.getByRole('textbox')
    expect(textarea).toHaveValue('')
    expect(textarea.parentElement?.style.width).toBe('')
  })

  it.each([
    { rule: true, expected: true },
    { rule: false, expected: false },
    { rule: { value: true, message: 'Required' }, expected: true },
    { rule: { value: false, message: 'Optional' }, expected: false },
  ])('maps required rule $rule to native required=$expected', ({ rule, expected }) => {
    renderWithProviders(<OptionalTextareaHarness required={rule} />)
    expect((screen.getByRole('textbox') as HTMLTextAreaElement).required).toBe(expected)
    expect(screen.queryByText('*') !== null).toBe(expected)
  })

  it('stretches password fields to full width', () => {
    renderWithProviders(<PasswordFieldHarness fullWidth />)
    expect(screen.getByLabelText('Password').parentElement?.parentElement).toHaveStyle({ width: '100%' })
  })
})
