import { ListInstitutionOnboardingPage } from '@/features/InstitutionOnboarding/pages/ListInstitutionOnboardingPage'
import { fireEvent, renderWithProviders, screen } from '@/test'
import { Route, Routes, useLocation } from 'react-router'
import { beforeEach, describe, expect, it, vi } from 'vitest'

const { useListInstitutionQuery } = vi.hoisted(() => ({
  useListInstitutionQuery: vi.fn(),
}))

vi.mock('@/store/api/institution-onboarding.api', async (importOriginal) => {
  const original = await importOriginal<typeof import('@/store/api/institution-onboarding.api')>()

  return { ...original, useListInstitutionQuery }
})

const institutions = [
  {
    id: 'institution-1',
    name: 'Sydney Learning Centre',
    type: 'school',
    location: { city: 'Sydney', state: 'NSW' },
    facultyCount: 3,
    status: 'draft',
  },
  {
    id: 'institution-2',
    name: 'Melbourne University',
    type: 'university',
    location: { city: 'Melbourne', state: 'VIC' },
    facultyCount: 5,
    status: 'active',
  },
]

const InstitutionDestination = () => {
  const { pathname } = useLocation()
  return <div>Institution details: {pathname}</div>
}

const renderPage = () =>
  renderWithProviders(
    <Routes>
      <Route element={<ListInstitutionOnboardingPage />} path='/' />
      <Route element={<div>Onboarding details</div>} path='/institution-onboarding/details' />
      <Route element={<InstitutionDestination />} path='/institution/:institutionId' />
      <Route element={<InstitutionDestination />} path='/institution-onboarding/faculties/:institutionId' />
    </Routes>,
  )

describe('ListInstitutionOnboardingPage', () => {
  beforeEach(() => {
    useListInstitutionQuery.mockReset().mockReturnValue({
      data: { data: institutions },
      isLoading: false,
      isError: false,
    })
  })

  it('shows a loading indicator while institutions are loading', () => {
    useListInstitutionQuery.mockReturnValue({ isLoading: true, isError: false })
    renderPage()

    expect(screen.getByRole('progressbar', { name: 'Loading' })).toBeInTheDocument()
    expect(screen.queryByText('No data returned')).not.toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'Add Institution' })).not.toBeInTheDocument()
  })

  it.each([
    { data: undefined, isLoading: false, isError: false },
    { data: { data: institutions }, isLoading: false, isError: true },
  ])('shows the fallback when data is missing or the query fails: %j', (queryResult) => {
    useListInstitutionQuery.mockReturnValue(queryResult)
    renderPage()

    expect(screen.getByText('No data returned')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'View Institution' })).not.toBeInTheDocument()
  })

  it('renders the returned institutions and their details', () => {
    renderPage()

    for (const institution of institutions) {
      expect(screen.getByText(institution.name)).toBeInTheDocument()
      expect(screen.getByText(`${institution.location.city}, ${institution.location.state}`)).toBeInTheDocument()
      expect(screen.getByText(`${institution.facultyCount} faculties`)).toBeInTheDocument()
      expect(screen.getByText(institution.type)).toBeInTheDocument()
    }
    expect(screen.getByText('Draft')).toBeInTheDocument()
    expect(screen.getByText('Active')).toBeInTheDocument()
    expect(screen.getAllByRole('button', { name: 'View Institution' })).toHaveLength(2)
  })

  it.each([
    ['pending_review', 'Pending review', 'View Institution'],
    ['faculty_setup_required', 'Setup faculty', 'Continue setup'],
    ['draft', 'Draft', 'View Institution'],
    ['approved', 'Approved', 'View Institution'],
    ['rejected', 'Rejected', 'View Institution'],
    ['cancelled', 'Cancelled', 'View Institution'],
    ['active', 'Active', 'View Institution'],
  ])('renders the status and action for %s', (status, label, action) => {
    useListInstitutionQuery.mockReturnValue({
      data: { data: [{ ...institutions[0], status }] },
      isLoading: false,
      isError: false,
    })
    renderPage()

    expect(screen.getByText(label)).toBeInTheDocument()
    expect(screen.getByRole('button', { name: action })).toBeEnabled()
  })

  it('renders the default action when the status is missing', () => {
    useListInstitutionQuery.mockReturnValue({
      data: { data: [{ ...institutions[0], status: undefined }] },
      isLoading: false,
      isError: false,
    })
    renderPage()

    expect(screen.getByRole('button', { name: 'View Institution' })).toBeEnabled()
    expect(screen.queryByRole('button', { name: 'Continue setup' })).not.toBeInTheDocument()
  })

  it.each(['institution-1', 'campus/north ?#'])('resumes faculty setup for %s', (id) => {
    useListInstitutionQuery.mockReturnValue({
      data: { data: [{ ...institutions[0], id, status: 'faculty_setup_required' }] },
      isLoading: false,
      isError: false,
    })
    renderPage()

    fireEvent.click(screen.getByRole('button', { name: 'Continue setup' }))

    expect(
      screen.getByText(`Institution details: /institution-onboarding/faculties/${encodeURIComponent(id)}`),
    ).toBeInTheDocument()
  })

  it('keeps the add institution actions available for an empty list', () => {
    useListInstitutionQuery.mockReturnValue({ data: { data: [] }, isLoading: false, isError: false })
    renderPage()

    expect(screen.getByRole('button', { name: 'Add Institution' })).toBeInTheDocument()
    expect(screen.getByText('Connect a new educational partner to your network.')).toBeInTheDocument()
    expect(screen.queryByRole('button', { name: 'View Institution' })).not.toBeInTheDocument()
    expect(screen.queryByText('No data returned')).not.toBeInTheDocument()
  })

  it('navigates to institution onboarding from the header button', () => {
    renderPage()

    fireEvent.click(screen.getByRole('button', { name: 'Add Institution' }))

    expect(screen.getByText('Onboarding details')).toBeInTheDocument()
  })

  it('navigates to institution onboarding from the add institution card', () => {
    renderPage()

    fireEvent.click(screen.getByText('Connect a new educational partner to your network.'))

    expect(screen.getByText('Onboarding details')).toBeInTheDocument()
  })

  it('navigates to the selected institution', () => {
    renderPage()

    fireEvent.click(screen.getAllByRole('button', { name: 'View Institution' })[1]!)

    expect(screen.getByText('Institution details: /institution/institution-2')).toBeInTheDocument()
  })

  it('encodes special characters in the institution ID when navigating', () => {
    useListInstitutionQuery.mockReturnValue({
      data: { data: [{ ...institutions[0], id: 'campus/north ?#' }] },
      isLoading: false,
      isError: false,
    })
    renderPage()

    fireEvent.click(screen.getByRole('button', { name: 'View Institution' }))

    expect(screen.getByText('Institution details: /institution/campus%2Fnorth%20%3F%23')).toBeInTheDocument()
  })
})
