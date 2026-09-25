import { CrmDocumentUploader } from '@/components/elements/CrmDocumentUploader/CrmDocumentUploader'
import { fireEvent, renderWithProviders, screen, waitFor } from '@/test'
import { afterAll, afterEach, describe, expect, it, vi } from 'vitest'

vi.hoisted(() => {
  vi.stubEnv('VITE_CRM_API_URL', 'https://crm.test')
})

afterAll(() => vi.unstubAllEnvs())
afterEach(() => vi.unstubAllGlobals())

const uploadedUrl = 'https://knowledge-base.s3.example.com/documents/user-id/logos/logo.png'

describe('CrmDocumentUploader', () => {
  it('uploads a dropped file and returns its URL', async () => {
    const onUploaded = vi.fn()
    const fetchMock = vi.fn(
      async () =>
        new Response(
          JSON.stringify({
            objectKey: 'documents/user-id/logos/logo.png',
            messageId: 'message-123',
            fileSize: '4',
            url: uploadedUrl,
          }),
          { status: 201, headers: { 'Content-Type': 'application/json' } },
        ),
    )
    vi.stubGlobal('fetch', fetchMock)
    const { container } = renderWithProviders(
      <CrmDocumentUploader
        bucketName='institution-assets'
        userEmail='ada@example.com'
        folderPath='logos'
        onUploaded={onUploaded}
      />,
    )
    const file = new File(['logo'], 'logo.png', { type: 'image/png' })
    const input = container.querySelector('input[type="file"]')

    expect(input).not.toBeNull()
    fireEvent.change(input!, { target: { files: [file] } })

    await waitFor(() => expect(onUploaded).toHaveBeenCalledExactlyOnceWith(uploadedUrl))
    expect(screen.getByRole('img', { name: 'logo.png' })).toHaveAttribute('src', uploadedUrl)
    expect(screen.getByText(uploadedUrl)).toBeInTheDocument()

    const sentRequest = vi.mocked(fetch).mock.calls[0]![0] as Request
    const body = await sentRequest.clone().text()
    const formData = await sentRequest.formData()
    expect(new URL(sentRequest.url).pathname).toBe('/document-uploader/upload')
    expect(formData.get('userEmail')).toBe('ada@example.com')
    expect(formData.get('folderPath')).toBe('logos')
    expect(formData.get('bucketName')).toBe('institution-assets')
    expect(body.indexOf('name="bucketName"')).toBeLessThan(body.indexOf('name="file"'))
    expect(body.indexOf('name="folderPath"')).toBeLessThan(body.indexOf('name="file"'))
    expect(body.indexOf('name="userEmail"')).toBeLessThan(body.indexOf('name="file"'))
  })
})
