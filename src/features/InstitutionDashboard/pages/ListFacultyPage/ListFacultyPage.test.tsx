import { ListFacultyPage } from '@/features/InstitutionDashboard/pages/ListFacultyPage/ListFacultyPage'
import { act, fireEvent, mockCurrentUser, renderWithProviders, screen, waitFor, within } from '@/test'
import { Route, Routes } from 'react-router'
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

const { useListFacultyQuery, createFaculty, unwrap, refetch } = vi.hoisted(() => {
  const unwrap = vi.fn()
  return {
    useListFacultyQuery: vi.fn(),
    createFaculty: vi.fn(() => ({ unwrap })),
    unwrap,
    refetch: vi.fn(),
  }
})

vi.mock('@/store/api/faculty/faculty.api', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/store/api/faculty/faculty.api')>()),
  useListFacultyQuery,
}))

vi.mock('@/store/api/institution-onboarding/institution-onboarding.api', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/store/api/institution-onboarding/institution-onboarding.api')>()),
  useCreateFacultyMutation: () => [createFaculty],
}))

vi.mock('@/layout/InstitutionDashboardLayout/InstitutionDashboardLayout', async () => {
  const { Outlet } = await import('react-router')
  return { InstitutionDashboardLayout: () => <Outlet /> }
})

const faculties = [
  {
    id: 'faculty-1',
    name: 'Engineering',
    description: 'Engineering and technology',
    iconKey: 'book',
    colorKey: '#123456',
    status: 'active',
    subjectCount: 3,
    resourceCount: 12,
  },
  {
    id: 'faculty-2',
    name: 'Arts',
    description: 'Arts and humanities',
    status: 'draft',
    subjectCount: 0,
    resourceCount: 2,
  },
]
const newFaculty = { name: 'Science', code: 'SCI', description: 'Science and research' }

const renderPage = ({ institutionId = 'institution-1', signedIn = true } = {}) =>
  renderWithProviders(
    <Routes>
      <Route path='/faculties/:institutionId?' element={<ListFacultyPage />} />
    </Routes>,
    {
      initialEntries: [institutionId ? `/faculties/${encodeURIComponent(institutionId)}` : '/faculties'],
      preloadedState: { user: signedIn ? mockCurrentUser : null },
    },
  )

const openAndFillForm = () => {
  fireEvent.click(screen.getByRole('button', { name: 'Add Faculty' }))
  for (const [name, value] of [
    ['Faculty Name', newFaculty.name],
    ['Faculty Code', newFaculty.code],
    ['Description', newFaculty.description],
  ]) {
    fireEvent.change(screen.getByRole('textbox', { name }), { target: { value } })
  }
}

describe('ListFacultyPage', () => {
  beforeEach(() => {
    useListFacultyQuery.mockReset().mockReturnValue({ currentData: faculties, refetch })
    createFaculty.mockClear()
    unwrap.mockReset().mockResolvedValue({})
    refetch.mockReset().mockResolvedValue({})
  })

  afterEach(() => {
    vi.restoreAllMocks()
  })

  it('renders all returned faculties and maps their counts to the tiles', () => {
    renderPage()

    expect(screen.getByText('Our Faculties')).toBeInTheDocument()
    expect(screen.getByText('Manage your institution’s faculties and academic structure.')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Add Faculty' })).toBeEnabled()
    expect(screen.getAllByText('View Units')).toHaveLength(2)
    for (const faculty of faculties) {
      const tile = screen.getByText(faculty.name).closest('section')!
      expect(within(tile).getByText(faculty.description)).toBeInTheDocument()
      expect(
        within(within(tile).getByText('UNITS').parentElement!).getByText(String(faculty.subjectCount)),
      ).toBeInTheDocument()
      expect(
        within(within(tile).getByText('RESOURCES').parentElement!).getByText(String(faculty.resourceCount)),
      ).toBeInTheDocument()
    }
    expect(screen.getByText('ACTIVE')).toBeInTheDocument()
    expect(screen.getByText('DRAFT')).toBeInTheDocument()
  })

  it.each(['institution-1', 'institution/north ?#'])('queries the institution from the route: %s', (institutionId) => {
    renderPage({ institutionId })
    expect(useListFacultyQuery).toHaveBeenCalledWith({ institutionId })
  })

  it.each([{ data: undefined }, { data: [] }])(
    'keeps the add action available when there are no returned faculties: %j',
    ({ data }) => {
      useListFacultyQuery.mockReturnValue({ currentData: data, refetch })
      renderPage()

      expect(screen.getByText('Our Faculties')).toBeInTheDocument()
      expect(screen.getByRole('button', { name: 'Add Faculty' })).toBeEnabled()
      expect(screen.queryByText('View Units')).not.toBeInTheDocument()
    },
  )

  it.each([{ institutionId: '' }, { signedIn: false }])(
    'disables creation without institution or user context: %j',
    (options) => {
      renderPage(options)
      const button = screen.getByRole('button', { name: 'Add Faculty' })
      expect(button).toBeDisabled()

      fireEvent.click(button)

      expect(screen.queryByRole('dialog')).not.toBeInTheDocument()
      expect(createFaculty).not.toHaveBeenCalled()
    },
  )

  it.each(['Cancel', 'Close modal'])('opens the real creation modal and dismisses it using %s', async (action) => {
    renderPage()
    fireEvent.click(screen.getByRole('button', { name: 'Add Faculty' }))
    expect(screen.getByRole('dialog', { name: /^Add new Faculty/ })).toBeInTheDocument()

    fireEvent.click(screen.getByRole('button', { name: action }))

    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
    expect(createFaculty).not.toHaveBeenCalled()
    expect(refetch).not.toHaveBeenCalled()
  })

  it('creates the faculty with route and user IDs, then closes the modal', async () => {
    let finishCreation!: (value: object) => void
    unwrap.mockReturnValueOnce(
      new Promise((resolve) => {
        finishCreation = resolve
      }),
    )
    renderPage()
    openAndFillForm()
    const saveButton = screen.getByRole('button', { name: 'Save Faculty' })
    fireEvent.click(saveButton)

    await waitFor(() =>
      expect(createFaculty).toHaveBeenCalledExactlyOnceWith({
        ...newFaculty,
        institutionId: 'institution-1',
        createdById: mockCurrentUser.id,
      }),
    )
    expect(unwrap).toHaveBeenCalledOnce()
    expect(refetch).not.toHaveBeenCalled()
    expect(saveButton).toBeDisabled()
    expect(screen.getByRole('progressbar', { name: 'Loading' })).toBeInTheDocument()

    await act(async () => {
      finishCreation({})
    })
    expect(refetch).not.toHaveBeenCalled()
    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
  })

  it('keeps the modal and entered values after creation fails and closes after a successful retry', async () => {
    unwrap.mockRejectedValueOnce(new Error('Network unavailable'))
    renderPage()
    openAndFillForm()
    fireEvent.click(screen.getByRole('button', { name: 'Save Faculty' }))

    await waitFor(() => expect(unwrap).toHaveBeenCalledOnce())
    await waitFor(() => expect(screen.getByRole('button', { name: 'Save Faculty' })).toBeEnabled())
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(screen.getByRole('textbox', { name: 'Faculty Name' })).toHaveValue(newFaculty.name)
    expect(screen.getByRole('textbox', { name: 'Faculty Code' })).toHaveValue(newFaculty.code)
    expect(screen.getByRole('textbox', { name: 'Description' })).toHaveValue(newFaculty.description)
    expect(refetch).not.toHaveBeenCalled()
    await waitFor(() => expect(screen.getByRole('button', { name: 'Save Faculty' })).toBeEnabled())

    fireEvent.click(screen.getByRole('button', { name: 'Save Faculty' }))

    await waitFor(() => expect(screen.queryByRole('dialog')).not.toBeInTheDocument())
    expect(createFaculty).toHaveBeenCalledTimes(2)
    expect(refetch).not.toHaveBeenCalled()
  })

  it('requires a faculty name before submitting the creation form', async () => {
    renderPage()
    fireEvent.click(screen.getByRole('button', { name: 'Add Faculty' }))
    fireEvent.click(screen.getByRole('button', { name: 'Save Faculty' }))

    await waitFor(() => expect(screen.getByRole('textbox', { name: 'Faculty Name' })).toBeInvalid())
    expect(screen.getByRole('dialog')).toBeInTheDocument()
    expect(createFaculty).not.toHaveBeenCalled()
    expect(refetch).not.toHaveBeenCalled()
  })
})
