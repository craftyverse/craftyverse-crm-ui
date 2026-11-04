import { fireEvent, renderWithProviders, screen } from '@/test'
import { skipToken } from '@reduxjs/toolkit/query'
import { Outlet, Route, Routes, useLocation, useOutletContext } from 'react-router'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import tabStyles from '../../components/SubjectTabs/SubjectTabs.module.scss'
import { SubjectLayout, type SubjectLayoutContext } from './SubjectLayout'
import styles from './SubjectLayout.module.scss'

const queries = vi.hoisted(() => ({ institution: vi.fn(), faculty: vi.fn(), subject: vi.fn() }))
vi.mock('@/store/api/institution-onboarding/institution-onboarding.api', () => ({
  useRetrieveInstitutionQuery: queries.institution,
}))
vi.mock('@/store/api/faculty/faculty.api', () => ({ useRetrieveFacultyQuery: queries.faculty }))
vi.mock('@/store/api/subject/subject.api', () => ({ useRetrieveSubjectOverviewQuery: queries.subject }))

const Overview = () => {
  const { subjectCode } = useOutletContext<SubjectLayoutContext>()
  return <div>Overview content for {subjectCode}</div>
}
const Location = () => {
  const { pathname, search } = useLocation()
  return <output aria-label='Current location'>{pathname + search}</output>
}
const renderLayout = (path = '/institution-1/unit/subject-1/overview?facultyId=faculty-1') =>
  renderWithProviders(
    <>
      <Location />
      <Routes>
        <Route path='/previous' element={<div>Previous page</div>} />
        <Route path='/:institutionId/unit/:subjectId' element={<SubjectLayout />}>
          <Route path='overview' element={<Overview />} />
          <Route path='shared-resources' element={<Outlet />}>
            <Route index element={<div>Shared resources content</div>} />
            <Route path='detail' element={<div>Resource detail</div>} />
          </Route>
        </Route>
      </Routes>
    </>,
    { initialEntries: ['/previous', path] },
  )

describe('SubjectLayout', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    queries.institution.mockReturnValue({ currentData: { name: 'University' } })
    queries.faculty.mockReturnValue({ currentData: { name: 'Science' } })
    queries.subject.mockReturnValue({
      currentData: { subjectInformation: { code: 'COMP1001', name: 'Computer Science' } },
    })
  })

  it('shows loading and error states while the subject is unavailable', () => {
    queries.subject.mockReturnValue({})
    const { unmount } = renderLayout()
    expect(screen.getByRole('progressbar', { name: 'Loading' })).toBeInTheDocument()
    unmount()
    queries.subject.mockReturnValue({ isError: true })
    renderLayout()
    expect(screen.getByRole('alert')).toHaveTextContent('Unable to load subject overview.')
  })

  it('loads route data, renders breadcrumbs and passes the subject code to the outlet', () => {
    renderLayout()
    expect(queries.institution).toHaveBeenCalledWith({ institutionId: 'institution-1' })
    expect(queries.faculty).toHaveBeenCalledWith({ facultyId: 'faculty-1' })
    expect(queries.subject).toHaveBeenCalledWith({ subjectId: 'subject-1' })
    expect(screen.getByRole('link', { name: 'University' })).toHaveAttribute('href', '/institution-1/faculty')
    expect(screen.getByRole('link', { name: 'Science' })).toHaveAttribute(
      'href',
      '/institution-1/faculty/units?facultyId=faculty-1',
    )
    expect(screen.getByText('Computer Science')).toBeInTheDocument()
    expect(screen.getByText('Overview content for COMP1001')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /overview/i })).toHaveClass(tabStyles.active)
  })

  it('navigates between tabs while preserving the query string', () => {
    renderLayout()
    fireEvent.click(screen.getByRole('button', { name: /shared resources/i }))
    expect(screen.getByLabelText('Current location')).toHaveTextContent(
      '/institution-1/unit/subject-1/shared-resources?facultyId=faculty-1',
    )
    expect(screen.getByText('Shared resources content')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /shared resources/i })).toHaveClass(tabStyles.active)
    fireEvent.click(screen.getByRole('button', { name: /overview/i }))
    expect(screen.getByLabelText('Current location')).toHaveTextContent(
      '/institution-1/unit/subject-1/overview?facultyId=faculty-1',
    )
    expect(screen.getByText('Overview content for COMP1001')).toBeInTheDocument()
  })

  it('keeps the shared resources tab active for nested routes', () => {
    renderLayout('/institution-1/unit/subject-1/shared-resources/detail')
    expect(screen.getByText('Resource detail')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /shared resources/i })).toHaveClass(tabStyles.active)
    expect(queries.faculty).toHaveBeenCalledWith(skipToken)
  })

  it('uses fallback labels if institution and faculty names are unavailable', () => {
    queries.institution.mockReturnValue({})
    queries.faculty.mockReturnValue({})
    renderLayout()
    expect(screen.getByRole('link', { name: 'Institution' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Units' })).toBeInTheDocument()
  })

  it('skips unavailable route IDs and omits their breadcrumbs', () => {
    renderWithProviders(
      <Routes>
        <Route element={<SubjectLayout />}>
          <Route path='/' element={<Overview />} />
        </Route>
      </Routes>,
      { initialEntries: ['/?facultyId=faculty-1'] },
    )
    expect(queries.institution).toHaveBeenCalledWith(skipToken)
    expect(queries.subject).toHaveBeenCalledWith(skipToken)
    expect(screen.queryByRole('link', { name: 'University' })).not.toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Science' })).not.toBeInTheDocument()
  })

  it('navigates back to the previous page', async () => {
    const { container } = renderLayout()
    fireEvent.click(container.querySelector(`.${styles.pageBackIconWrapper} > div`)!)
    expect(await screen.findByText('Previous page')).toBeInTheDocument()
  })
})
