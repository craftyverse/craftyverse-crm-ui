import { CrmBaseForm } from '@/components/controls/CrmForm/CrmBaseForm/CrmBaseForm'
import { fireEvent, renderWithProviders, screen, waitFor } from '@/test'
import type { KeyboardEvent } from 'react'
import { useForm, type UseFormReturn } from 'react-hook-form'
import { describe, expect, it, vi } from 'vitest'

type FormValues = {
  name: string
}

const FormHarness = ({
  canSubmit = true,
  disabled,
  disableAfterSubmit,
  onEnter,
  onError,
  onSubmit = vi.fn(),
}: {
  canSubmit?: boolean
  disabled?: boolean
  disableAfterSubmit?: boolean
  onEnter?: (event: KeyboardEvent<HTMLFormElement>) => void
  onError?: () => void
  onSubmit?: (values: FormValues) => void
}) => {
  const methods = useForm<FormValues>({
    defaultValues: { name: 'Ada' },
  })

  return (
    <CrmBaseForm
      canSubmit={canSubmit}
      className='custom-form'
      disabled={disabled}
      disableAfterSubmit={disableAfterSubmit}
      methods={methods}
      onEnter={onEnter}
      onError={onError}
      onSubmit={onSubmit}
    >
      <input aria-label='Name' {...methods.register('name', { required: 'Enter a name' })} />
      <button type='submit'>Save</button>
    </CrmBaseForm>
  )
}

const submitForm = () => {
  fireEvent.submit(screen.getByRole('button', { name: 'Save' }).closest('form') as HTMLFormElement)
}

describe('CrmBaseForm', () => {
  it('submits validated values when the form can submit', async () => {
    const onSubmit = vi.fn()

    renderWithProviders(<FormHarness onSubmit={onSubmit} />)

    expect(screen.getByRole('button', { name: 'Save' }).closest('form')).toHaveClass('custom-form')

    submitForm()

    await waitFor(() => expect(onSubmit).toHaveBeenCalledWith({ name: 'Ada' }, expect.anything()))
  })

  it('blocks submission when canSubmit is false', () => {
    const onSubmit = vi.fn()

    renderWithProviders(<FormHarness canSubmit={false} onSubmit={onSubmit} />)

    submitForm()

    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('does not submit when onSubmit is omitted', () => {
    const methods = {
      formState: { isSubmitSuccessful: false, isSubmitting: false },
      handleSubmit: vi.fn(() => vi.fn()),
    }

    renderWithProviders(
      <CrmBaseForm canSubmit methods={methods}>
        <button type='submit'>Save</button>
      </CrmBaseForm>,
    )

    submitForm()

    expect(methods.handleSubmit).not.toHaveBeenCalled()
  })

  it('calls onError when validation fails', async () => {
    const onError = vi.fn()
    const onSubmit = vi.fn()

    renderWithProviders(<FormHarness onError={onError} onSubmit={onSubmit} />)

    fireEvent.change(screen.getByLabelText('Name'), { target: { value: '' } })
    submitForm()

    await waitFor(() => expect(onError).toHaveBeenCalledOnce())
    expect(onSubmit).not.toHaveBeenCalled()
  })

  it('runs onEnter when Enter is pressed', () => {
    const onEnter = vi.fn()

    renderWithProviders(<FormHarness onEnter={onEnter} />)

    const form = screen.getByRole('button', { name: 'Save' }).closest('form') as HTMLFormElement

    fireEvent.keyDown(form, { key: 'Enter' })
    fireEvent.keyDown(form, { key: 'Tab' })

    expect(onEnter).toHaveBeenCalledOnce()
  })

  it('disables fields when the form is disabled, submitting, successful, or locked after submit', () => {
    const submittingMethods = {
      formState: { isSubmitSuccessful: false, isSubmitting: true },
      handleSubmit: vi.fn(),
    } as unknown as UseFormReturn<FormValues>

    const { rerender } = renderWithProviders(<FormHarness disabled />)

    expect(screen.getByLabelText('Name')).toBeDisabled()
    expect(screen.getByRole('button', { name: 'Save' })).toBeDisabled()

    rerender(<FormHarness disableAfterSubmit />)
    expect(screen.getByLabelText('Name')).toBeDisabled()

    rerender(
      <CrmBaseForm canSubmit methods={submittingMethods}>
        <input aria-label='Name' />
        <button type='submit'>Save</button>
      </CrmBaseForm>,
    )
    expect(screen.getByLabelText('Name')).toBeDisabled()

    rerender(
      <CrmBaseForm
        canSubmit
        methods={{
          formState: { isSubmitSuccessful: true, isSubmitting: false },
          handleSubmit: vi.fn(),
        }}
      >
        <input aria-label='Name' />
        <button type='submit'>Save</button>
      </CrmBaseForm>,
    )
    expect(screen.getByLabelText('Name')).toBeDisabled()
  })
})
