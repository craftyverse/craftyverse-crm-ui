import { crmApi } from '@/store/api'
import { facultyApi } from '@/store/api/faculty/faculty.api'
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
      reducer: { [crmApi.reducerPath]: crmApi.reducer },
      middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(crmApi.middleware),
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
        const response = new URL(input.url).pathname.startsWith('/faculty/institution/')
          ? data
          : { data, pagination: { page: 1, pageSize: 10, total: data.length, totalPages: 1 } }
        return new Response(JSON.stringify(response), { headers: { 'Content-Type': 'application/json' } })
      })
      vi.stubGlobal('fetch', fetchMock)
      const store = configureStore({
        reducer: { [crmApi.reducerPath]: crmApi.reducer },
        middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(crmApi.middleware),
      })
      const first = store.dispatch(
        institutionOnboardingApi.endpoints.listOnboardingFaculty.initiate({ institutionId: 'institution-1' }),
      )
      const second = store.dispatch(
        institutionOnboardingApi.endpoints.listOnboardingFaculty.initiate({ institutionId: 'institution-2' }),
      )
      const dashboardFirst = store.dispatch(
        facultyApi.endpoints.listFaculty.initiate({ institutionId: 'institution-1' }),
      )
      const dashboardSecond = store.dispatch(
        facultyApi.endpoints.listFaculty.initiate({ institutionId: 'institution-2' }),
      )
      try {
        await Promise.all([first.unwrap(), second.unwrap(), dashboardFirst.unwrap(), dashboardSecond.unwrap()])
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
        expect(
          facultyApi.endpoints.listFaculty.select({ institutionId: 'institution-1' })(store.getState()).data,
        ).toEqual(success ? [faculty] : [])
        expect(getRequests.filter((id) => id === 'institution-1')).toHaveLength(success ? 4 : 2)
        expect(getRequests.filter((id) => id === 'institution-2')).toHaveLength(2)
        expect(
          institutionOnboardingApi.endpoints.listOnboardingFaculty.select({ institutionId: 'institution-2' })(
            store.getState(),
          ).data?.data,
        ).toEqual([])
      } finally {
        dashboardFirst.unsubscribe()
        dashboardSecond.unsubscribe()
        first.unsubscribe()
        second.unsubscribe()
        store.dispatch(institutionOnboardingApi.util.resetApiState())
      }
    },
  )
})

describe('institution cache invalidation', () => {
  it.each([true, false])('refreshes matching details and lists after an update (success: %s)', async (success) => {
    const getRequests: string[] = []
    vi.stubGlobal(
      'fetch',
      vi.fn(async (input: Request) => {
        const path = new URL(input.url).pathname
        if (input.method === 'GET') getRequests.push(path)
        return new Response(JSON.stringify({ id: 'institution-1', name: 'Institution' }), {
          status: input.method === 'PATCH' && !success ? 400 : 200,
          headers: { 'Content-Type': 'application/json' },
        })
      }),
    )
    const store = configureStore({
      reducer: { [crmApi.reducerPath]: crmApi.reducer },
      middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(crmApi.middleware),
    })
    const queries = [
      store.dispatch(
        institutionOnboardingApi.endpoints.retrieveInstitution.initiate({ institutionId: 'institution-1' }),
      ),
      store.dispatch(
        institutionOnboardingApi.endpoints.retrieveInstitution.initiate({ institutionId: 'institution-2' }),
      ),
      store.dispatch(institutionOnboardingApi.endpoints.listInstitution.initiate({})),
      store.dispatch(institutionOnboardingApi.endpoints.listInstitution.initiate({ pageSize: 4 })),
    ]
    try {
      await Promise.all(queries.map((query) => query.unwrap()))
      await store.dispatch(
        institutionOnboardingApi.endpoints.updateInstitution.initiate({
          params: { institutionId: 'institution-1' },
          body: { name: 'Updated institution' },
        }),
      )
      await Promise.all(store.dispatch(institutionOnboardingApi.util.getRunningQueriesThunk()))
      expect(getRequests.filter((path) => path === '/institution-onboarding/institution-1')).toHaveLength(
        success ? 2 : 1,
      )
      expect(getRequests.filter((path) => path === '/institution-onboarding/institution-2')).toHaveLength(1)
      expect(getRequests.filter((path) => path === '/institution-onboarding')).toHaveLength(success ? 4 : 2)
    } finally {
      queries.forEach((query) => query.unsubscribe())
      store.dispatch(institutionOnboardingApi.util.resetApiState())
    }
  })
})

it.each([true, false])('refreshes institution lists after creation (success: %s)', async (success) => {
  let listRequests = 0
  vi.stubGlobal(
    'fetch',
    vi.fn(async (input: Request) => {
      if (input.method === 'GET') listRequests++
      return new Response(JSON.stringify({ data: [] }), {
        status: input.method === 'POST' && !success ? 400 : 200,
        headers: { 'Content-Type': 'application/json' },
      })
    }),
  )
  const store = configureStore({
    reducer: { [crmApi.reducerPath]: crmApi.reducer },
    middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(crmApi.middleware),
  })
  const queries = [
    store.dispatch(institutionOnboardingApi.endpoints.listInstitution.initiate({})),
    store.dispatch(institutionOnboardingApi.endpoints.listInstitution.initiate({ pageSize: 4 })),
  ]
  try {
    await Promise.all(queries.map((query) => query.unwrap()))
    await store.dispatch(
      institutionOnboardingApi.endpoints.createInstitution.initiate({
        name: 'New institution',
        type: 'university',
        status: 'draft',
        location: { city: 'Sydney', state: 'NSW', country: 'Australia', timezone: 'Australia/Sydney' },
      }),
    )
    await Promise.all(store.dispatch(institutionOnboardingApi.util.getRunningQueriesThunk()))
    expect(listRequests).toBe(success ? 4 : 2)
  } finally {
    queries.forEach((query) => query.unsubscribe())
    store.dispatch(institutionOnboardingApi.util.resetApiState())
  }
})
