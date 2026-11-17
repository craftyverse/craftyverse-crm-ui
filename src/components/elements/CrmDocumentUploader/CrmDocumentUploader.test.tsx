import { CrmDocumentUploader } from '@/components/elements/CrmDocumentUploader'
import { fireEvent, renderWithProviders, screen, waitFor } from '@/test'
import { afterAll, afterEach, describe, expect, it, vi } from 'vitest'

vi.hoisted(() => {
  vi.stubEnv('VITE_CRM_API_URL', 'https://crm.test')
})

afterAll(() => vi.unstubAllEnvs())
afterEach(() => vi.unstubAllGlobals())

const uploadedUrl = 'https://knowledge-base.s3.example.com/documents/user-id/logos/logo.png'

describe('CrmDocumentUploader', () => {
  it('calls the optional link action without opening file selection', () => {
    const onAddLink = vi.fn()
    const { container } = renderWithProviders(
      <CrmDocumentUploader
        bucketName='institution-assets'
        userEmail='ada@example.com'
        folderPath='documents'
        onUploaded={vi.fn()}
        onAddLink={onAddLink}
      />,
    )
    const input = container.querySelector('input[type="file"]')!
    const click = vi.spyOn(input, 'click')

    fireEvent.click(screen.getByRole('button', { name: 'Add link' }))

    expect(onAddLink).toHaveBeenCalledOnce()
    expect(click).not.toHaveBeenCalled()
  })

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

  it('can hide the document row while still uploading', async () => {
    const onUploaded = vi.fn()
    vi.stubGlobal(
      'fetch',
      vi.fn(
        async () =>
          new Response(JSON.stringify({ url: uploadedUrl }), {
            status: 201,
            headers: { 'Content-Type': 'application/json' },
          }),
      ),
    )
    const { container } = renderWithProviders(
      <CrmDocumentUploader
        bucketName='institution-assets'
        userEmail='ada@example.com'
        folderPath='logos'
        onUploaded={onUploaded}
        icon='image'
        showDocumentRow={false}
      />,
    )

    fireEvent.change(container.querySelector('input[type="file"]')!, {
      target: { files: [new File(['logo'], 'logo.png', { type: 'image/png' })] },
    })

    await waitFor(() => expect(onUploaded).toHaveBeenCalledExactlyOnceWith(uploadedUrl))
    expect(screen.queryByText('logo.png')).not.toBeInTheDocument()
    expect(screen.queryByText(uploadedUrl)).not.toBeInTheDocument()
  })
})
