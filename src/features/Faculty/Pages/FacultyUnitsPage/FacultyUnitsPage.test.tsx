import { FacultyUnitsPage } from '@/features/Faculty/Pages/FacultyUnitsPage/FacultyUnitsPage'
import { act, fireEvent, renderWithProviders, screen, waitFor } from '@/test'
import { mockFaculty } from '@/test/faculty'
import type { CrmType } from '@craftyverse/types'
import { within } from '@testing-library/react'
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

const subjectList: CrmType.subject.ListSubjectByFacultyReply = {
  overallSummary: {
    totalSubjectCount: 12,
    totalResourcesCount: 45,
    totalCollectionCount: 8,
    totalPublishedCount: 30,
    totalReviewNeededCount: 10,
    totalProcessingCount: 5,
  },
  subjects: [],
  pagination: { page: 1, pageSize: 20, total: 0, totalPages: 0 },
}

const searchResults: CrmType.subject.ListSubjectByFacultyReply = {
  ...subjectList,
  overallSummary: subjectList.overallSummary,
  subjects: [
    {
      id: 'math-101',
      code: 'MATH101',
      name: 'Mathematics foundations',
      description: 'An introduction to mathematics',
      totalResourceCount: { label: 'Resources', count: 0 },
      collectionCount: { label: 'Collections', count: 0 },
      resourceSummary: { byProcessingStatus: {} },
      updateStatus: 'draft',
      timestamps: { createdAt: '2026-10-01T00:00:00Z', deletedAt: null },
    },
  ],
  pagination: { page: 1, pageSize: 20, total: 1, totalPages: 1 },
}

const expectFacultyTotals = () => {
  for (const [description, count] of [
    ['Total units', 12],
    ['Total resources', 45],
    ['Total collections', 8],
    ['Published resources', 30],
    ['Awaiting review', 10],
    ['Currently processing', 5],
  ] as const) {
    const card = screen.getByText(description).parentElement!
    expect(within(card).getByText(String(count))).toBeInTheDocument()
  }
}

describe('FacultyUnitsPage', () => {
  it.each([200, 500])('preserves the search input during a search returning %s', async (status) => {
    let finishSearch!: (response: Response) => void
    vi.stubGlobal(
      'fetch',
      vi.fn(async (input: Request) => {
        const url = new URL(input.url)
        if (url.pathname === '/subject/faculty-1' && url.searchParams.get('q') === 'math') {
          return new Promise<Response>((resolve) => {
            finishSearch = resolve
          })
        }
        const responses: Record<string, unknown> = {
          '/faculty/faculty-1': mockFaculty,
          '/institution-onboarding/institution-1': { name: 'Institution' },
          '/subject/faculty-1': subjectList,
        }
        if (!(url.pathname in responses)) throw new Error(`Unexpected request: ${url.pathname}`)
        return new Response(JSON.stringify(responses[url.pathname]), {
          headers: { 'Content-Type': 'application/json' },
        })
      }),
    )

    renderPage()
    const input = await screen.findByRole('searchbox', { name: 'Search units' })
    expectFacultyTotals()
    fireEvent.change(input, { target: { value: 'math' } })
    await waitFor(() => expect(finishSearch).toBeTypeOf('function'))
    expect(screen.getByRole('progressbar', { name: 'Loading' })).toBeInTheDocument()
    expectFacultyTotals()
    expect(screen.getByRole('searchbox', { name: 'Search units' })).toBe(input)
    expect(input).toHaveValue('math')

    await act(async () => {
      finishSearch(
        new Response(JSON.stringify(searchResults), {
          status,
          headers: { 'Content-Type': 'application/json' },
        }),
      )
    })
    if (status === 500) {
      expect(await screen.findByRole('alert')).toHaveTextContent('Failed to load units.')
    } else {
      expect(await screen.findByText('Mathematics foundations')).toBeInTheDocument()
      expect(screen.getByText('MATH101')).toBeInTheDocument()
      expect(screen.getByRole('button', { name: 'All units 1' })).toBeInTheDocument()
    }
    expectFacultyTotals()
    expect(screen.queryByRole('progressbar', { name: 'Loading' })).not.toBeInTheDocument()
    expect(screen.getByRole('searchbox', { name: 'Search units' })).toBe(input)
    expect(input).toHaveValue('math')
  })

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
        const responses: Record<string, unknown> = {
          '/faculty/faculty-1': mockFaculty,
          '/institution-onboarding/institution-1': { name: 'Institution' },
          '/subject/faculty-1': subjectList,
          '/subject/faculty-2': subjectList,
        }
        if (!(path in responses)) throw new Error(`Unexpected request: ${path}`)
        const data = responses[path]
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
