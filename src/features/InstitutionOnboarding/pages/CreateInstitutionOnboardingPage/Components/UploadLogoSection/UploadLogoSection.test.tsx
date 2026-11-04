import { UploadLogoSection } from '@/features/InstitutionOnboarding/pages/CreateInstitutionOnboardingPage/Components/UploadLogoSection/UploadLogoSection'
import { fireEvent, mockCurrentUser, renderWithProviders, screen, waitFor } from '@/test'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const { uploadDocument, unwrap } = vi.hoisted(() => {
  const unwrap = vi.fn()
  return { uploadDocument: vi.fn(() => ({ unwrap })), unwrap }
})
vi.mock('@/store/api/document-uploader/document-uploader.api', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/store/api/document-uploader/document-uploader.api')>()),
  useUploadDocumentMutation: () => [uploadDocument, { isLoading: false }],
}))

const renderSection = (onUploaded = vi.fn(), signedIn = true) =>
  renderWithProviders(
    <UploadLogoSection onUploaded={onUploaded} />,
    signedIn ? { preloadedState: { user: mockCurrentUser } } : {},
  )

describe('UploadLogoSection', () => {
  beforeEach(() => {
    vi.stubEnv('VITE_DOCUMENT_UPLOAD_BUCKET_NAME', 'institution-assets')
    uploadDocument.mockClear()
    unwrap.mockReset().mockResolvedValue({ url: 'https://assets.example.com/logo.png' })
  })
  afterEach(() => vi.unstubAllEnvs())

  it.each([
    ['logo.png', 'image/png'],
    ['logo.svg', 'image/svg+xml'],
  ])('uploads %s with the signed-in email and returns its URL', async (name, type) => {
    const onUploaded = vi.fn()
    const { container } = renderSection(onUploaded)
    const file = new File(['logo'], name, { type })
    fireEvent.change(container.querySelector('input[type="file"]')!, { target: { files: [file] } })
    await waitFor(() => expect(onUploaded).toHaveBeenCalledExactlyOnceWith('https://assets.example.com/logo.png'))
    expect(uploadDocument).toHaveBeenCalledExactlyOnceWith({
      file,
      folderPath: 'logos',
      bucketName: 'institution-assets',
      userEmail: mockCurrentUser.email,
    })
  })

  it('disables uploads without a signed-in user', () => {
    renderSection(vi.fn(), false)
    expect(screen.getByRole('button', { name: 'Upload files' })).toBeDisabled()
  })

  it('disables uploads without a configured bucket', () => {
    vi.stubEnv('VITE_DOCUMENT_UPLOAD_BUCKET_NAME', '')
    renderSection()
    expect(screen.getByRole('button', { name: 'Upload files' })).toBeDisabled()
  })

  it.each([
    ['unsupported file', () => new File(['text'], 'notes.txt', { type: 'text/plain' })],
    ['oversized logo', () => new File([new Uint8Array(2 * 1024 * 1024 + 1)], 'large.png', { type: 'image/png' })],
  ])('rejects an %s without calling the upload API', async (_label, createFile) => {
    const onUploaded = vi.fn()
    const { container } = renderSection(onUploaded)
    const file = createFile()
    // A subsequent valid selection provides an observable completion point for the drop handler.
    fireEvent.change(container.querySelector('input[type="file"]')!, { target: { files: [file] } })
    const validFile = new File(['logo'], 'valid.png', { type: 'image/png' })
    fireEvent.change(container.querySelector('input[type="file"]')!, { target: { files: [validFile] } })
    await waitFor(() => expect(onUploaded).toHaveBeenCalledOnce())
    expect(uploadDocument).toHaveBeenCalledExactlyOnceWith(expect.objectContaining({ file: validFile }))
  })
})
