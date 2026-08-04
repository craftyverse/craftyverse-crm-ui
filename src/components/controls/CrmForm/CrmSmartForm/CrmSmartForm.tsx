import { CrmBaseForm, type CrmBaseFormProps } from '@/components/controls/CrmForm/CrmBaseForm'
import { HttpClientError } from '@/lib/http'
import type { FieldValues, SubmitHandler, UseFormReturn } from 'react-hook-form'

type CrmSmartFormProps<TValues extends FieldValues, TResponse> = {
  /** React Hook Form methods used to manage values, validation, submission state, and root errors. */
  methods: UseFormReturn<TValues>

  /** Sends validated form values to the API and resolves with the successful response. */
  submitRequest: (values: TValues) => Promise<TResponse>

  /** Called after `submitRequest` resolves successfully. */
  onSubmitSuccess?: (response: TResponse) => void

  /** Called when `submitRequest` rejects with an `HttpClientError`. */
  onSubmitError?: (error: HttpClientError) => void

  /**
   * Maps HTTP status codes to user-facing submission messages.
   * The `unknown` message is used when no status-specific message is configured.
   */
  statusMessages?: Partial<Record<number | 'unknown', string>>
} & Omit<CrmBaseFormProps<TValues>, 'methods' | 'onSubmit' | 'onError'>

export const CrmSmartForm = <TValues extends FieldValues, TResponse>({
  methods,
  submitRequest,
  onSubmitSuccess,
  onSubmitError,
  statusMessages,
  ...formProps
}: CrmSmartFormProps<TValues, TResponse>) => {
  const handleSubmit: SubmitHandler<TValues> = async (values) => {
    methods.clearErrors('root.submit')

    try {
      const response = await submitRequest(values)
      onSubmitSuccess?.(response)
    } catch (error) {
      if (!(error instanceof HttpClientError)) {
        throw error
      }

      const message =
        (error.status !== undefined ? statusMessages?.[error.status] : undefined) ??
        statusMessages?.unknown ??
        error.message

      methods.setError('root.submit', {
        type: 'server',
        message,
      })

      onSubmitError?.(error)
    }
  }
  return <CrmBaseForm {...formProps} canSubmit methods={methods} onSubmit={handleSubmit} />
}
