import { CrmSmartForm } from '@/components/controls/CrmForm/CrmSmartForm/CrmSmartForm'
import { renderWithProviders } from '@/test'
import type { ReactNode } from 'react'
import type { FieldValues, SubmitHandler, UseFormReturn } from 'react-hook-form'
import { beforeEach, describe, expect, it, vi } from 'vitest'

const { baseFormSpy } = vi.hoisted(() => ({
  baseFormSpy: vi.fn(),
}))

vi.mock('@/components/controls/CrmForm/CrmBaseForm', () => ({
  CrmBaseForm: (props: { children?: ReactNode }) => {
    baseFormSpy(props)
    return <>{props.children}</>
  },
}))

type TestFormValues = {
  email: string
}

type CapturedBaseFormProps<TValues extends FieldValues> = {
  onSubmit: SubmitHandler<TValues>
}

const createMethods = () => {
  const clearErrors = vi.fn()
  const setError = vi.fn()
  const methods = { clearErrors, setError } as unknown as UseFormReturn<TestFormValues>

  return { clearErrors, methods, setError }
}

const getBaseFormProps = () => baseFormSpy.mock.lastCall?.[0] as CapturedBaseFormProps<TestFormValues>

describe('CrmSmartForm', () => {
  beforeEach(() => baseFormSpy.mockClear())

  it('uses an explicit status message before the API error message', async () => {
    const error = {
      status: 409,
      data: { code: 'INSTITUTION_DOMAIN_CONFLICT', message: 'Domain already in use' },
    }
    const { methods, setError } = createMethods()

    renderWithProviders(
      <CrmSmartForm
        methods={methods}
        submitRequest={vi.fn().mockRejectedValue(error)}
        statusMessages={{ 409: 'Choose another institution domain.' }}
      />,
    )

    await getBaseFormProps().onSubmit({ email: 'admin@test.io' }, undefined)

    expect(setError).toHaveBeenCalledWith('root.submit', {
      type: 'server',
      message: 'Choose another institution domain.',
    })
  })

  it('displays a validated API message and exposes its code to the error callback', async () => {
    const error = {
      status: 409,
      data: { code: 'INSTITUTION_DOMAIN_CONFLICT', message: 'Domain already in use' },
    }
    const { methods, setError } = createMethods()
    const onSubmitError = vi.fn()

    renderWithProviders(
      <CrmSmartForm methods={methods} submitRequest={vi.fn().mockRejectedValue(error)} onSubmitError={onSubmitError} />,
    )

    await getBaseFormProps().onSubmit({ email: 'admin@test.io' }, undefined)

    expect(setError).toHaveBeenCalledWith('root.submit', {
      type: 'server',
      message: 'Domain already in use',
    })
    expect(onSubmitError).toHaveBeenCalledWith(error, error.data)
  })

  it('calls onSubmitSuccess after the request resolves', async () => {
    const { clearErrors, methods } = createMethods()
    const onSubmitSuccess = vi.fn()
    const response = { id: 'user-1' }

    renderWithProviders(
      <CrmSmartForm
        methods={methods}
        onSubmitSuccess={onSubmitSuccess}
        submitRequest={vi.fn().mockResolvedValue(response)}
      />,
    )

    await getBaseFormProps().onSubmit({ email: 'admin@test.io' }, undefined)

    expect(clearErrors).toHaveBeenCalledWith('root.submit')
    expect(onSubmitSuccess).toHaveBeenCalledWith(response)
  })

  it.each([
    ['a fetch error without data', { status: 500 }],
    ['null response data', { status: 500, data: null }],
    ['a non-object body', { status: 500, data: 'fail' }],
    ['a body without a code', { status: 500, data: { message: 'Nope' } }],
    ['an empty code', { status: 500, data: { code: '  ', message: 'Nope' } }],
    ['an empty message', { status: 500, data: { code: 'ERR', message: '  ' } }],
  ])('falls back to the generic message for %s', async (_name, error) => {
    const { methods, setError } = createMethods()

    renderWithProviders(<CrmSmartForm methods={methods} submitRequest={vi.fn().mockRejectedValue(error)} />)

    await getBaseFormProps().onSubmit({ email: 'admin@test.io' }, undefined)

    expect(setError).toHaveBeenCalledWith('root.submit', {
      type: 'server',
      message: 'Request failed',
    })
  })

  it('treats a non-fetch object as a generic failure', async () => {
    const { methods, setError } = createMethods()

    renderWithProviders(
      <CrmSmartForm methods={methods} submitRequest={vi.fn().mockRejectedValue({ message: 'no status' })} />,
    )

    await getBaseFormProps().onSubmit({ email: 'admin@test.io' }, undefined)

    expect(setError).toHaveBeenCalledWith('root.submit', {
      type: 'server',
      message: 'Request failed',
    })
  })

  it('uses the unknown message for an unmapped numeric status with a malformed body', async () => {
    const { methods, setError } = createMethods()

    renderWithProviders(
      <CrmSmartForm
        methods={methods}
        submitRequest={vi.fn().mockRejectedValue({ status: 502, data: { message: 'Unsafe detail' } })}
        statusMessages={{ unknown: 'The service is unavailable.' }}
      />,
    )

    await getBaseFormProps().onSubmit({ email: 'admin@test.io' }, undefined)

    expect(setError).toHaveBeenCalledWith('root.submit', {
      type: 'server',
      message: 'The service is unavailable.',
    })
  })

  it.each([
    ['a network error', { status: 'FETCH_ERROR', error: 'Failed to fetch' }],
    ['a non-RTK error', new TypeError('Unexpected failure')],
  ])('uses a safe generic message for %s', async (_name, error) => {
    const { methods, setError } = createMethods()

    renderWithProviders(<CrmSmartForm methods={methods} submitRequest={vi.fn().mockRejectedValue(error)} />)

    await getBaseFormProps().onSubmit({ email: 'admin@test.io' }, undefined)

    expect(setError).toHaveBeenCalledWith('root.submit', {
      type: 'server',
      message: 'Request failed',
    })
  })
})
