import axios, {
  type AxiosError,
  type AxiosInstance,
  type AxiosRequestConfig,
  type CreateAxiosDefaults,
  isAxiosError,
} from 'axios'

export type HttpClientOptions = {
  baseURL: string
  headers?: CreateAxiosDefaults['headers']
  timeoutMs?: number
  withCredentials?: boolean
}

export type HttpClientRequestOptions = Pick<AxiosRequestConfig, 'headers' | 'params' | 'signal' | 'withCredentials'>

export class HttpClientError extends Error {
  readonly code: string | undefined
  readonly data: unknown
  readonly method: string | undefined
  readonly status: number | undefined
  readonly statusText: string | undefined
  readonly url: string | undefined

  constructor(options: {
    cause: unknown
    code?: string
    data: unknown
    message: string
    method?: string
    status?: number
    statusText?: string
    url?: string
  }) {
    super(options.message)
    this.name = 'HttpClientError'
    this.cause = options.cause
    this.code = options.code
    this.data = options.data
    this.method = options.method
    this.status = options.status
    this.statusText = options.statusText
    this.url = options.url
  }
}

const buildHttpClientError = (error: AxiosError, client: AxiosInstance) => {
  const method = error.config?.method?.toUpperCase()
  const url = error.config ? client.getUri(error.config) : undefined
  const status = error.response?.status
  const statusText = error.response?.statusText

  const options: ConstructorParameters<typeof HttpClientError>[0] = {
    cause: error,
    data: error.response?.data,
    message:
      status && method && url
        ? `HTTP ${method} ${url} failed with ${status} ${statusText ?? ''}`.trim()
        : error.message,
  }

  if (error.code !== undefined) {
    options.code = error.code
  }

  if (method !== undefined) {
    options.method = method
  }

  if (status !== undefined) {
    options.status = status
  }

  if (statusText !== undefined) {
    options.statusText = statusText
  }

  if (url !== undefined) {
    options.url = url
  }

  return new HttpClientError(options)
}

export const createHttpClient = ({
  baseURL,
  headers,
  timeoutMs = 10_000,
  withCredentials = false,
}: HttpClientOptions) => {
  const axiosOptions: CreateAxiosDefaults = {
    baseURL,
    timeout: timeoutMs,
    withCredentials,
  }

  if (headers !== undefined) {
    axiosOptions.headers = headers
  }

  const client = axios.create(axiosOptions)

  const request = async <TResponse>(config: AxiosRequestConfig): Promise<TResponse> => {
    try {
      const response = await client.request<TResponse>(config)

      return response.data
    } catch (error) {
      if (isAxiosError(error)) {
        throw buildHttpClientError(error, client)
      }

      throw error
    }
  }

  return {
    delete: <TResponse>(url: string, options: HttpClientRequestOptions = {}) => {
      return request<TResponse>({ ...options, method: 'DELETE', url })
    },
    get: <TResponse>(url: string, options: HttpClientRequestOptions = {}) => {
      return request<TResponse>({ ...options, method: 'GET', url })
    },
    instance: client,
    patch: <TRequest, TResponse>(url: string, data?: TRequest, options: HttpClientRequestOptions = {}) => {
      return request<TResponse>({ ...options, data, method: 'PATCH', url })
    },
    post: <TRequest, TResponse>(url: string, data?: TRequest, options: HttpClientRequestOptions = {}) => {
      return request<TResponse>({ ...options, data, method: 'POST', url })
    },
    put: <TRequest, TResponse>(url: string, data?: TRequest, options: HttpClientRequestOptions = {}) => {
      return request<TResponse>({ ...options, data, method: 'PUT', url })
    },
  }
}

export type HttpClient = ReturnType<typeof createHttpClient>

export const studydeskApiHttpClient = createHttpClient({
  baseURL: import.meta.env.VITE_API_URL ?? 'http://localhost:3010',
  withCredentials: true,
})
