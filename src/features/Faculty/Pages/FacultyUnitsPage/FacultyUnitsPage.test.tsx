import { FacultyUnitsPage } from '@/features/Faculty/Pages/FacultyUnitsPage/FacultyUnitsPage'
import { fireEvent, renderWithProviders, screen } from '@/test'
import { mockFaculty } from '@/test/faculty'
import { Link, Route, Routes } from 'react-router'
import { afterEach, describe, expect, it, vi } from 'vitest'

afterEach(() => vi.unstubAllGlobals())

const renderPage = (search = '?facultyId=faculty-1') =>
  renderWithProviders(
    <>
      <Link to='/institution-1/faculty/units?facultyId=faculty-2'>Switch faculty</Link>
      <Routes>
        <Route path='/:institutionId/faculty/units' element={<FacultyUnitsPage />} />
      </Routes>
    </>,
    { initialEntries: [`/institution-1/faculty/units${search}`] },
  )

describe('FacultyUnitsPage', () => {
  it('uses URL IDs and never displays the previous faculty while switching', async () => {
    let finishFaculty!: (response: Response) => void
    vi.stubGlobal(
      'fetch',
      vi.fn(async (input: Request) => {
        const path = new URL(input.url).pathname
        if (path === '/faculty/faculty-2')
          return new Promise<Response>((resolve) => {
            finishFaculty = resolve
          })
        const data = path === '/faculty/faculty-1' ? mockFaculty : { name: 'Institution' }
        return new Response(JSON.stringify(data), { headers: { 'Content-Type': 'application/json' } })
      }),
    )
    renderPage()
    expect(await screen.findByRole('button', { name: 'Create Unit' })).toBeInTheDocument()
    expect(screen.getAllByText(mockFaculty.name)).toHaveLength(2)
    fireEvent.click(screen.getByRole('link', { name: 'Switch faculty' }))
    expect(screen.queryByText(mockFaculty.name)).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Create Unit' })).not.toBeInTheDocument()
    await vi.waitFor(() => expect(finishFaculty).toBeTypeOf('function'))
    finishFaculty(
      new Response(JSON.stringify({ ...mockFaculty, id: 'faculty-2', name: 'Arts' }), {
        headers: { 'Content-Type': 'application/json' },
      }),
    )
    expect(await screen.findByRole('button', { name: 'Create Unit' })).toBeInTheDocument()
    expect(screen.getAllByText('Arts')).toHaveLength(2)
    expect(screen.queryByText(mockFaculty.name)).not.toBeInTheDocument()
  })

  it('requires a faculty ID and does not fetch without it', () => {
    const fetchMock = vi.fn()
    vi.stubGlobal('fetch', fetchMock)
    renderPage('')
    expect(screen.getByText('Select a faculty to view its units.')).toBeInTheDocument()
    expect(fetchMock).not.toHaveBeenCalled()
  })

  it('does not render creation actions after a failed request', async () => {
    vi.stubGlobal(
      'fetch',
      vi.fn(async () => new Response('{}', { status: 500 })),
    )
    renderPage()
    expect(await screen.findByRole('alert')).toHaveTextContent('Failed to load faculty details.')
    expect(screen.queryByRole('button', { name: 'Create Unit' })).not.toBeInTheDocument()
  })
})
