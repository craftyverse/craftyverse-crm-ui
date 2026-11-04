import { SubjectCreatePage } from '@/features/Subject/pages/SubjectCreatePage/SubjectCreatePage'
import { fireEvent, renderWithProviders, screen } from '@/test'
import { mockFaculty } from '@/test/faculty'
import { Link, Route, Routes, useLocation } from 'react-router'
import { afterEach, describe, expect, it, vi } from 'vitest'

vi.hoisted(() => vi.stubEnv('VITE_CRM_API_URL', 'https://crm.test'))
afterEach(() => vi.unstubAllGlobals())

const SubjectDestination = () => {
  const { pathname, search } = useLocation()
  return (
    <div>
      Units destination: {pathname}
      {search}
    </div>
  )
}

const renderPage = () =>
  renderWithProviders(
    <>
      <Link to='/unit/create/faculty-2'>Switch faculty</Link>
      <Routes>
        <Route path='/unit/create/:facultyId' element={<SubjectCreatePage />} />
        <Route path='/previous' element={<div>Previous page</div>} />
        <Route path='/:institutionId/faculty/units' element={<SubjectDestination />} />
      </Routes>
    </>,
    { initialEntries: ['/previous', '/unit/create/faculty-1'] },
  )

const mockRequests = (institution: { name: string; type?: string } = { name: 'First institution', type: 'school' }) => {
  const fetchMock = vi.fn(async (input: Request) => {
    const path = new URL(input.url).pathname
    let data: unknown
    if (path === '/faculty/faculty-1') data = mockFaculty
    else if (path === '/institution-onboarding/institution-1') data = institution
    else if (path === '/subject' && input.method === 'POST') data = { message: 'Unit created' }
    else throw new Error(`Unexpected request: ${input.method} ${path}`)

    return new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json' } })
  })
  vi.stubGlobal('fetch', fetchMock)
  return fetchMock
}

const fillRequiredFields = () => {
  fireEvent.change(screen.getByRole('textbox', { name: 'Unit code' }), { target: { value: 'COMP1001' } })
  fireEvent.change(screen.getByRole('textbox', { name: 'Unit name' }), {
    target: { value: 'Introduction to Computer Science' },
  })
}

describe('SubjectCreatePage', () => {
  it.each([
    { institutionType: 'school', expectedType: 'school' },
    { institutionType: undefined, expectedType: 'university' },
  ])(
    'creates a draft unit using type $expectedType and navigates to its faculty',
    async ({ institutionType, expectedType }) => {
      const fetchMock = mockRequests({ name: 'First institution', type: institutionType })
      renderPage()
      await screen.findByText(/first institution/i)
      fillRequiredFields()
      fireEvent.change(screen.getByRole('textbox', { name: 'Description' }), {
        target: { value: 'Computing fundamentals' },
      })
      fireEvent.click(screen.getByRole('button', { name: 'Create Unit' }))

      await vi.waitFor(() => expect(fetchMock.mock.calls.some(([request]) => request.method === 'POST')).toBe(true))
      const request = fetchMock.mock.calls.find(([request]) => request.method === 'POST')![0]
      expect(request.url).toBe('https://crm.test/subject')
      expect(await request.json()).toEqual({
        code: 'COMP1001',
        name: 'Introduction to Computer Science',
        description: 'Computing fundamentals',
        owningFacultyId: 'faculty-1',
        institutionId: 'institution-1',
        type: expectedType,
        status: 'draft',
      })
      expect(
        await screen.findByText('Units destination: /institution-1/faculty/units?facultyId=faculty-1'),
      ).toBeInTheDocument()
    },
  )

  it('does not create a unit or navigate when required fields are empty', async () => {
    const fetchMock = mockRequests()
    renderPage()
    await screen.findByText(/first institution/i)
    // Submit directly to exercise React Hook Form validation beyond native required checks.
    fireEvent.submit(screen.getByRole('button', { name: 'Create Unit' }).closest('form')!)

    expect(await screen.findByText('Please enter a unit code')).toBeInTheDocument()
    expect(screen.getByText('Please enter a unit name')).toBeInTheDocument()
    expect(fetchMock.mock.calls.some(([request]) => request.method === 'POST')).toBe(false)
    expect(screen.queryByText(/Units destination:/)).not.toBeInTheDocument()
  })

  it('returns to the previous page when the form is empty', async () => {
    mockRequests()
    renderPage()
    await screen.findByText(mockFaculty.name)
    fireEvent.click(screen.getByText('Back to Units'))

    expect(await screen.findByText('Previous page')).toBeInTheDocument()
    expect(screen.queryByText('Leave without saving?')).not.toBeInTheDocument()
  })

  it('returns without confirmation when the form only contains whitespace', async () => {
    mockRequests()
    renderPage()
    await screen.findByText(mockFaculty.name)
    fireEvent.change(screen.getByRole('textbox', { name: 'Unit name' }), { target: { value: '   ' } })
    fireEvent.click(screen.getByText('Back to Units'))

    expect(await screen.findByText('Previous page')).toBeInTheDocument()
    expect(screen.queryByText('Leave without saving?')).not.toBeInTheDocument()
  })

  it('preserves unsaved values when editing continues and leaves after discard is confirmed', async () => {
    mockRequests()
    renderPage()
    await screen.findByText(mockFaculty.name)
    fillRequiredFields()
    fireEvent.click(screen.getByText('Back to Units'))

    expect(await screen.findByText('Leave without saving?')).toBeInTheDocument()
    expect(screen.queryByText('Previous page')).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Keep editing' }))
    await vi.waitFor(() => expect(screen.queryByText('Leave without saving?')).not.toBeInTheDocument())
    expect(screen.getByRole('textbox', { name: 'Unit code' })).toHaveValue('COMP1001')
    expect(screen.getByRole('textbox', { name: 'Unit name' })).toHaveValue('Introduction to Computer Science')

    fireEvent.click(screen.getByText('Back to Units'))
    fireEvent.click(await screen.findByRole('button', { name: 'Discard & leave' }))
    expect(await screen.findByText('Previous page')).toBeInTheDocument()
    await vi.waitFor(() => expect(screen.queryByText('Leave without saving?')).not.toBeInTheDocument())
  })

  it('loads direct links and hides previous faculty data while the URL changes', async () => {
    let finishFaculty!: (response: Response) => void
    const fetchMock = vi.fn(async (input: Request) => {
      const path = new URL(input.url).pathname
      if (path === '/faculty/faculty-2')
        return new Promise<Response>((resolve) => {
          finishFaculty = resolve
        })
      const data = path === '/faculty/faculty-1' ? mockFaculty : { name: 'First institution' }
      return new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json' } })
    })
    vi.stubGlobal('fetch', fetchMock)
    renderPage()
    expect(await screen.findByText(mockFaculty.name)).toBeInTheDocument()
    expect(await screen.findByText(/first institution/i)).toBeInTheDocument()
    fireEvent.click(screen.getByRole('link', { name: 'Switch faculty' }))
    expect(screen.queryByText(mockFaculty.name)).not.toBeInTheDocument()
    expect(screen.queryByText(/first institution/i)).not.toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Create Unit' })).toBeInTheDocument()
    // Wait until the request has started before resolving it.
    await vi.waitFor(() => expect(finishFaculty).toBeTypeOf('function'))
    finishFaculty(
      new Response(JSON.stringify({ ...mockFaculty, id: 'faculty-2', name: 'Arts' }), {
        headers: { 'Content-Type': 'application/json' },
      }),
    )
    expect(await screen.findByText('Arts')).toBeInTheDocument()
    expect(screen.queryByText(mockFaculty.name)).not.toBeInTheDocument()
  })
})
