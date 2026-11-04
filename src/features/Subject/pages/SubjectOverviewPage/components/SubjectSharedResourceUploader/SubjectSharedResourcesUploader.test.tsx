import { fireEvent, mockCurrentUser, renderWithProviders, screen, waitFor } from '@/test'
import { Route, Routes } from 'react-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { SubjectSharedResourcesUploader } from './SubjectSharedResourcesUploader'

const { uploadDocument, unwrap } = vi.hoisted(() => {
  const unwrap = vi.fn()
  return { uploadDocument: vi.fn<(args: { file: File }) => { unwrap: typeof unwrap }>(() => ({ unwrap })), unwrap }
})

vi.mock('@/store/api/document-uploader/document-uploader.api', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/store/api/document-uploader/document-uploader.api')>()),
  useUploadDocumentMutation: () => [uploadDocument, { isLoading: false }],
}))

const renderUploader = (subjectId = 'subject-1', signedIn = true) =>
  renderWithProviders(
    <Routes>
      <Route path={subjectId ? '/subjects/:subjectId' : '/subjects'} element={<SubjectSharedResourcesUploader />} />
    </Routes>,
    {
      initialEntries: [subjectId ? `/subjects/${subjectId}` : '/subjects'],
      preloadedState: { user: signedIn ? mockCurrentUser : null },
    },
  )

describe('SubjectSharedResourcesUploader', () => {
  beforeEach(() => {
    vi.stubEnv('VITE_DOCUMENT_UPLOAD_BUCKET_NAME', 'subject-assets')
    uploadDocument.mockClear()
    unwrap.mockReset().mockResolvedValue({ url: 'https://assets.example.com/resource.pdf' })
  })

  afterEach(() => vi.unstubAllEnvs())

  it.each([
    ['outline.pdf', 'application/pdf'],
    ['slides.pptx', 'application/vnd.openxmlformats-officedocument.presentationml.presentation'],
    ['reading.docx', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'],
  ])('uploads %s to the current subject folder', async (name, type) => {
    const { container } = renderUploader()
    expect(screen.getByText('Shared resources')).toBeInTheDocument()
    expect(screen.getByText(/Syllabus, lecture slides and reading lists/)).toBeInTheDocument()
    const file = new File(['contents'], name, { type })
    fireEvent.change(container.querySelector('input[type="file"]')!, { target: { files: [file] } })

    await waitFor(() => expect(screen.getByText('https://assets.example.com/resource.pdf')).toBeInTheDocument())
    expect(uploadDocument).toHaveBeenCalledExactlyOnceWith({
      file,
      folderPath: 'subjects/subject-1/shared-resources',
      bucketName: 'subject-assets',
      userEmail: mockCurrentUser.email,
    })
  })

  it('rejects unsupported files and accepts multiple supported files', async () => {
    const { container } = renderUploader()
    const input = container.querySelector('input[type="file"]')!
    const unsupported = new File(['text'], 'notes.txt', { type: 'text/plain' })
    const pdf = new File(['pdf'], 'outline.pdf', { type: 'application/pdf' })
    const docx = new File(['docx'], 'reading.docx', {
      type: 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
    })
    fireEvent.change(input, { target: { files: [unsupported, pdf, docx] } })

    await waitFor(() => expect(uploadDocument).toHaveBeenCalledTimes(2))
    expect(uploadDocument.mock.calls.map(([args]) => args.file)).toEqual([pdf, docx])
    expect(screen.queryByText('notes.txt')).not.toBeInTheDocument()
  })

  it.each([
    ['a subject ID', '', true],
    ['a signed-in user', 'subject-1', false],
  ])('disables uploads without %s', (_reason, subjectId, signedIn) => {
    renderUploader(subjectId, signedIn)
    expect(screen.getByRole('button', { name: 'Upload files' })).toBeDisabled()
  })

  it('disables uploads without a configured bucket', () => {
    vi.stubEnv('VITE_DOCUMENT_UPLOAD_BUCKET_NAME', undefined)
    renderUploader()
    expect(screen.getByRole('button', { name: 'Upload files' })).toBeDisabled()
  })

  it('shows an upload error', async () => {
    unwrap.mockRejectedValue({ status: 500, data: { message: 'Upload failed' } })
    const { container } = renderUploader()
    fireEvent.change(container.querySelector('input[type="file"]')!, {
      target: { files: [new File(['pdf'], 'outline.pdf', { type: 'application/pdf' })] },
    })
    expect(await screen.findByText('Upload failed')).toBeInTheDocument()
    expect(screen.queryByText('outline.pdf')).not.toBeInTheDocument()
  })
})
