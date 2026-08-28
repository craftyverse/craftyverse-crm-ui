import { CrmBaseForm, type CrmBaseFormProps } from '@/components/controls/CrmForm/CrmBaseForm'
<<<<<<< Updated upstream
import { HttpClientError } from '@/lib/http'
=======
import type { CommonTypes } from '@craftyverse/types'
import type { FetchBaseQueryError } from '@reduxjs/toolkit/query'
>>>>>>> Stashed changes
import type { FieldValues, SubmitHandler, UseFormReturn } from 'react-hook-form'

const isFetchBaseQueryError = (error: unknown): error is FetchBaseQueryError =>
  typeof error === 'object' && error !== null && 'status' in error

const getApiError = (error: FetchBaseQueryError): CommonTypes.ApiError | undefined => {
  if (!('data' in error)) return undefined

  const data = error.data
  if (typeof data !== 'object' || data === null || !('code' in data) || !('message' in data)) return undefined
  if (typeof data.code !== 'string' || !data.code.trim()) return undefined
  if (typeof data.message !== 'string' || !data.message.trim()) return undefined

  return { code: data.code, message: data.message }
}

type CrmSmartFormProps<TValues extends FieldValues, TResponse> = {
  /** React Hook Form methods used to manage values, validation, submission state, and root errors. */
  methods: UseFormReturn<TValues>

  /** Sends validated form values to the API and resolves with the successful response. */
  submitRequest: (values: TValues) => Promise<TResponse>

  /** Called after `submitRequest` resolves successfully. */
  onSubmitSuccess?: (response: TResponse) => void

<<<<<<< Updated upstream
  /** Called when `submitRequest` rejects with an `HttpClientError`. */
  onSubmitError?: (error: HttpClientError) => void
=======
  /** Called when `submitRequest` rejects. */
  onSubmitError?: (error: unknown, apiError?: CommonTypes.ApiError) => void
>>>>>>> Stashed changes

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
<<<<<<< Updated upstream
      if (!(error instanceof HttpClientError)) {
        throw error
      }

      const message =
        (error.status !== undefined ? statusMessages?.[error.status] : undefined) ??
        statusMessages?.unknown ??
        error.message
=======
      const fetchError = isFetchBaseQueryError(error) ? error : undefined
      const apiError = fetchError ? getApiError(fetchError) : undefined
      const status = fetchError && typeof fetchError.status === 'number' ? fetchError.status : undefined
      const message =
        (status !== undefined ? statusMessages?.[status] : undefined) ??
        apiError?.message ??
        statusMessages?.unknown ??
        'Request failed'
>>>>>>> Stashed changes

      methods.setError('root.submit', {
        type: 'server',
        message,
      })

      onSubmitError?.(error, apiError)
    }
  }
  return <CrmBaseForm {...formProps} canSubmit methods={methods} onSubmit={handleSubmit} />
}
