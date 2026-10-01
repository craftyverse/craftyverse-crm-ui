import { CreateFacultiesPage } from '@/features/InstitutionOnboarding/pages/CreateFacultiesPage'
import { act, fireEvent, mockCurrentUser, renderWithProviders, screen } from '@/test'
import { MemoryRouter, Route, Routes, useLocation, useParams } from 'react-router'
import { afterAll, afterEach, beforeEach, describe, expect, it, vi } from 'vitest'

vi.hoisted(() => vi.stubEnv('VITE_CRM_API_URL', 'https://crm.test'))
beforeEach(() => {
  vi.stubGlobal(
    'fetch',
    vi.fn(async () => new Response(JSON.stringify({ id: 'institution-1', status: 'active' }))),
  )
})
afterEach(() => vi.unstubAllGlobals())
afterAll(() => vi.unstubAllEnvs())

vi.mock('@/store/api/institution-onboarding/institution-onboarding.api', async (importOriginal) => ({
  ...(await importOriginal<typeof import('@/store/api/institution-onboarding/institution-onboarding.api')>()),
  useListOnboardingFacultyQuery: () => ({ data: undefined }),
}))

const ConfirmationPage = () => {
  const { institutionId } = useParams()
  const { pathname } = useLocation()

  return (
    <div>
      <h1>Confirm institution</h1>
      <p>{institutionId}</p>
      <output aria-label='Current path'>{pathname}</output>
    </div>
  )
}

describe('CreateFacultiesPage', () => {
  it('returns to institution details when the institution ID is missing', () => {
    renderWithProviders(
      <Routes>
        <Route path='/' element={<CreateFacultiesPage />} />
        <Route path='/institution-onboarding/details' element={<div>Institution details</div>} />
      </Routes>,
    )
    expect(screen.getByText('Institution details')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Add Faculty' })).not.toBeInTheDocument()
  })

  it('renders the faculty section and the create institution action', () => {
    renderWithProviders(
      <MemoryRouter initialEntries={['/institution-onboarding/faculties/institution-1']}>
        <Routes>
          <Route path='/institution-onboarding/faculties/:institutionId' element={<CreateFacultiesPage />} />
        </Routes>
      </MemoryRouter>,
      { withRouter: false, preloadedState: { user: { currentUser: mockCurrentUser } } },
    )

    expect(screen.getByText('Faculties')).toBeInTheDocument()
    expect(screen.getByText('No Faculties yet')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: 'Add Faculty' })).toBeEnabled()
    expect(screen.getByRole('button', { name: 'Create Institution' })).toBeEnabled()
    expect(screen.getByRole('button', { name: 'Create Institution' })).toHaveAttribute('type', 'button')
  })

  it.each(['institution-1', 'institution /?#'])(
    'activates before continuing to confirmation for %s',
    async (institutionId) => {
      const encodedId = encodeURIComponent(institutionId)
      renderWithProviders(
        <Routes>
          <Route path='/institution-onboarding/faculties/:institutionId' element={<CreateFacultiesPage />} />
          <Route path='/institution-onboarding/confirm/:institutionId' element={<ConfirmationPage />} />
        </Routes>,
        {
          initialEntries: [`/institution-onboarding/faculties/${encodedId}`],
          preloadedState: { user: { currentUser: mockCurrentUser } },
        },
      )

      fireEvent.click(screen.getByRole('button', { name: 'Create Institution' }))

      expect(await screen.findByRole('heading', { name: 'Confirm institution' })).toBeInTheDocument()
      const request = vi.mocked(fetch).mock.calls[0]![0] as Request
      expect(request.url).toBe(`https://crm.test/institution-onboarding/institution/${encodedId}`)
      expect(request.method).toBe('PATCH')
      expect(await request.json()).toEqual({ status: 'active' })
      expect(screen.getByText(institutionId)).toBeInTheDocument()
      expect(screen.getByLabelText('Current path')).toHaveTextContent(`/institution-onboarding/confirm/${encodedId}`)
      expect(screen.queryByRole('button', { name: 'Create Institution' })).not.toBeInTheDocument()
    },
  )

  it('disables submission while saving and allows retry after failure', async () => {
    let resolveRequest!: (response: Response) => void
    vi.mocked(fetch).mockImplementationOnce(
      () =>
        new Promise<Response>((resolve) => {
          resolveRequest = resolve
        }),
    )
    renderWithProviders(
      <Routes>
        <Route path='/institution-onboarding/faculties/:institutionId' element={<CreateFacultiesPage />} />
        <Route path='/institution-onboarding/confirm/:institutionId' element={<ConfirmationPage />} />
      </Routes>,
      {
        initialEntries: ['/institution-onboarding/faculties/institution-1'],
        preloadedState: { user: { currentUser: mockCurrentUser } },
      },
    )

    const button = screen.getByRole('button', { name: 'Create Institution' })
    await act(async () => {
      fireEvent.click(button)
    })
    expect(button).toBeDisabled()
    expect(screen.queryByRole('heading', { name: 'Confirm institution' })).not.toBeInTheDocument()

    await act(async () => {
      resolveRequest(new Response(JSON.stringify({ message: 'Failed' }), { status: 500 }))
    })
    expect(await screen.findByRole('alert')).toHaveTextContent('Unable to activate the institution')
    expect(button).toBeEnabled()
    expect(screen.queryByRole('heading', { name: 'Confirm institution' })).not.toBeInTheDocument()

    fireEvent.click(button)
    expect(await screen.findByRole('heading', { name: 'Confirm institution' })).toBeInTheDocument()
  })
})
