// @vitest-environment node

import { documentUploaderApi } from '@/store/api/document-uploader/document-uploader.api'
import { configureStore } from '@reduxjs/toolkit'
import { afterAll, afterEach, describe, expect, it, vi } from 'vitest'

vi.hoisted(() => {
  vi.stubEnv('VITE_CRM_API_URL', 'https://crm.test')
})

afterAll(() => vi.unstubAllEnvs())
afterEach(() => vi.unstubAllGlobals())

const reply = {
  objectKey: 'documents/user-id/logos/logo.png',
  messageId: 'message-123',
  fileSize: '4',
  url: 'https://knowledge-base.s3.example.com/documents/user-id/logos/logo.png',
}

describe('uploadDocument', () => {
  it('posts the bucket, folder, user email, and file as multipart form data', async () => {
    const file = new File(['logo'], 'logo.png', { type: 'image/png' })
    const fetchMock = vi.fn(
      async () => new Response(JSON.stringify(reply), { status: 201, headers: { 'Content-Type': 'application/json' } }),
    )
    vi.stubGlobal('fetch', fetchMock)
    const store = configureStore({
      reducer: { [documentUploaderApi.reducerPath]: documentUploaderApi.reducer },
      middleware: (getDefaultMiddleware) => getDefaultMiddleware().concat(documentUploaderApi.middleware),
    })
    const mutation = store.dispatch(
      documentUploaderApi.endpoints.uploadDocument.initiate({
        file,
        bucketName: 'institution-assets',
        folderPath: 'logos',
        userEmail: 'ada@example.com',
      }),
    )

    try {
      await expect(mutation.unwrap()).resolves.toEqual(reply)
      expect(fetchMock).toHaveBeenCalledExactlyOnceWith(expect.any(Request))
      const sentRequest = vi.mocked(fetch).mock.calls[0]![0] as Request
      const url = new URL(sentRequest.url)
      const body = await sentRequest.clone().text()
      const formData = await sentRequest.formData()

      expect(url.origin).toBe('https://crm.test')
      expect(url.pathname).toBe('/document-uploader/upload')
      expect(sentRequest.method).toBe('POST')
      expect(sentRequest.credentials).toBe('include')
      expect(sentRequest.headers.get('content-type')).toMatch(/^multipart\/form-data/)
      expect(formData.get('folderPath')).toBe('logos')
      expect(formData.get('bucketName')).toBe('institution-assets')
      expect(body.indexOf('name="bucketName"')).toBeLessThan(body.indexOf('name="file"'))
      const uploadedFile = formData.get('file') as File
      expect(uploadedFile.name).toBe('logo.png')
      expect(uploadedFile.type).toBe('image/png')
      expect(await uploadedFile.text()).toBe('logo')
      expect(formData.get('userEmail')).toBe('ada@example.com')
      expect(body.indexOf('name="folderPath"')).toBeLessThan(body.indexOf('name="file"'))
      expect(body.indexOf('name="userEmail"')).toBeLessThan(body.indexOf('name="file"'))
    } finally {
      store.dispatch(documentUploaderApi.util.resetApiState())
    }
  })
})
