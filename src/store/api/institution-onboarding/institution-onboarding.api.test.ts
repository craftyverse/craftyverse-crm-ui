import { institutionOnboardingApi } from '@/store/api/institution-onboarding/institution-onboarding.api'
import { configureStore } from '@reduxjs/toolkit'
import { waitFor } from '@testing-library/react'
import { afterAll, afterEach, describe, expect, it, vi } from 'vitest'

vi.hoisted(() => {
  vi.stubEnv('VITE_CRM_API_URL', 'https://crm.test')
})

afterAll(() => vi.unstubAllEnvs())
afterEach(() => vi.unstubAllGlobals())

const faculty = { name: 'Science', code: 'SCI', description: 'Science faculty' }
const request = { ...faculty, institutionId: 'institution-1', createdById: 'user-1' }

describe('institution list request', () => {
  it.each([{}, { page: 2, pageSize: 25 }])('uses the CRM institution route with pagination %j', async (params) => {
    const response = {
      data: [{ id: 'institution-1', name: 'Sydney Learning Centre' }],
      pagination: { page: 1, pageSize: 20, total: 1, totalPages: 1 },
    }
    const fetchMock = vi.fn(
      async () => new Response(JSON.stringify(response), { headers: { 'Content-Type': 'application/json' } }),
    )
    vi.stubGlobal('fetch', fetchMock)
    const store = configureStore({
      reducer: { [institutionOnboardingApi.reducerPath]: institutionOnboardingApi.reducer },
      middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(institutionOnboardingApi.middleware),
    })
    const query = store.dispatch(institutionOnboardingApi.endpoints.listInstitution.initiate(params))
    try {
      await expect(query.unwrap()).resolves.toEqual(response)
      expect(fetchMock).toHaveBeenCalledExactlyOnceWith(expect.any(Request))
      const sentRequest = vi.mocked(fetch).mock.calls[0]![0] as Request
      const url = new URL(sentRequest.url)
      expect(url.origin).toBe('https://crm.test')
      expect(url.pathname).toBe('/institution-onboarding')
      expect(Object.fromEntries(url.searchParams)).toEqual(
        Object.fromEntries(Object.entries(params).map(([key, value]) => [key, String(value)])),
      )
      expect(sentRequest.method).toBe('GET')
      expect(sentRequest.credentials).toBe('include')
    } finally {
      query.unsubscribe()
      store.dispatch(institutionOnboardingApi.util.resetApiState())
    }
  })
})

describe('faculty list cache invalidation', () => {
  it.each([true, false])(
    'refreshes only the matching list after a successful create (success: %s)',
    async (success) => {
      let created = false
      const getRequests: string[] = []
      const fetchMock = vi.fn(async (input: Request) => {
        if (input.method === 'POST') {
          expect(await input.clone().json()).toEqual(request)
          created = success
          return new Response(JSON.stringify(success ? faculty : { message: 'Creation failed' }), {
            status: success ? 201 : 400,
            headers: { 'Content-Type': 'application/json' },
          })
        }
        const id = new URL(input.url).pathname.split('/').at(-1)!
        getRequests.push(id)
        const data = created && id === request.institutionId ? [faculty] : []
        return new Response(
          JSON.stringify({
            data,
            pagination: { page: 1, pageSize: 10, total: data.length, totalPages: 1 },
          }),
          { headers: { 'Content-Type': 'application/json' } },
        )
      })
      vi.stubGlobal('fetch', fetchMock)
      const store = configureStore({
        reducer: { [institutionOnboardingApi.reducerPath]: institutionOnboardingApi.reducer },
        middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(institutionOnboardingApi.middleware),
      })
      const first = store.dispatch(
        institutionOnboardingApi.endpoints.listOnboardingFaculty.initiate({ institutionId: 'institution-1' }),
      )
      const second = store.dispatch(
        institutionOnboardingApi.endpoints.listOnboardingFaculty.initiate({ institutionId: 'institution-2' }),
      )
      try {
        await Promise.all([first.unwrap(), second.unwrap()])
        const mutation = store.dispatch(institutionOnboardingApi.endpoints.createFaculty.initiate(request))
        const result = await mutation
        if (success) {
          expect(result).toHaveProperty('data')
          await waitFor(() =>
            expect(
              institutionOnboardingApi.endpoints.listOnboardingFaculty.select({ institutionId: 'institution-1' })(
                store.getState(),
              ).data?.data,
            ).toEqual([faculty]),
          )
        } else {
          expect(result).toHaveProperty('error')
        }
        await Promise.all(store.dispatch(institutionOnboardingApi.util.getRunningQueriesThunk()))
        expect(getRequests.filter((id) => id === 'institution-1')).toHaveLength(success ? 2 : 1)
        expect(getRequests.filter((id) => id === 'institution-2')).toHaveLength(1)
        expect(
          institutionOnboardingApi.endpoints.listOnboardingFaculty.select({ institutionId: 'institution-2' })(
            store.getState(),
          ).data?.data,
        ).toEqual([])
      } finally {
        first.unsubscribe()
        second.unsubscribe()
        store.dispatch(institutionOnboardingApi.util.resetApiState())
      }
    },
  )
})
