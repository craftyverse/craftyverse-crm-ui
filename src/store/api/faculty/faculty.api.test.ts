import { createAppStore } from '@/store'
import { facultyApi } from '@/store/api/faculty/faculty.api'
import { mockFaculty } from '@/test/faculty'
import { afterAll, afterEach, describe, expect, it, vi } from 'vitest'

vi.hoisted(() => vi.stubEnv('VITE_CRM_API_URL', 'https://crm.test'))
afterAll(() => vi.unstubAllEnvs())
afterEach(() => vi.unstubAllGlobals())

describe('faculty API cache', () => {
  it.each(['institution-1', 'campus/north ?#'])('lists faculties for encoded institution %s', async (institutionId) => {
    const fetchMock = vi.fn<typeof fetch>(
      async () => new Response(JSON.stringify([]), { headers: { 'Content-Type': 'application/json' } }),
    )
    vi.stubGlobal('fetch', fetchMock)
    const store = createAppStore()
    const query = store.dispatch(facultyApi.endpoints.listFaculty.initiate({ institutionId }))
    try {
      await expect(query.unwrap()).resolves.toEqual([])
      const request = fetchMock.mock.calls[0]![0] as Request
      expect(request.url).toBe(`https://crm.test/faculty/institution/${encodeURIComponent(institutionId)}`)
      expect(request.method).toBe('GET')
      expect(request.credentials).toBe('include')
    } finally {
      query.unsubscribe()
      store.dispatch(facultyApi.util.resetApiState())
    }
  })

  it.each(['faculty-2', 'faculty/north ?#'])('caches the retrieved faculty by ID: %s', async (facultyId) => {
    const faculty = { ...mockFaculty, id: facultyId, name: 'Arts' }
    const fetchMock = vi.fn<typeof fetch>(
      async () => new Response(JSON.stringify(faculty), { headers: { 'Content-Type': 'application/json' } }),
    )
    vi.stubGlobal('fetch', fetchMock)
    const store = createAppStore()
    const query = store.dispatch(facultyApi.endpoints.retrieveFaculty.initiate({ facultyId }))
    try {
      await expect(query.unwrap()).resolves.toEqual(faculty)
      const request = fetchMock.mock.calls[0]![0] as Request
      expect(request.url).toBe(`https://crm.test/faculty/${encodeURIComponent(facultyId)}`)
      expect(facultyApi.endpoints.retrieveFaculty.select({ facultyId })(store.getState()).data).toEqual(faculty)
    } finally {
      query.unsubscribe()
      store.dispatch(facultyApi.util.resetApiState())
    }
  })

  it('does not cache faculty data when retrieval fails', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => new Response('{}', { status: 500 })),
    )
    const store = createAppStore()
    const query = store.dispatch(facultyApi.endpoints.retrieveFaculty.initiate({ facultyId: 'missing' }))
    try {
      await expect(query.unwrap()).rejects.toMatchObject({ status: 500 })
      expect(
        facultyApi.endpoints.retrieveFaculty.select({ facultyId: 'missing' })(store.getState()).data,
      ).toBeUndefined()
    } finally {
      query.unsubscribe()
      store.dispatch(facultyApi.util.resetApiState())
    }
  })
})
