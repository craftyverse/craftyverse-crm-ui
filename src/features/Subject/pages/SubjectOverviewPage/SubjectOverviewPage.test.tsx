import { fireEvent, renderWithProviders, screen } from '@/test'
import { skipToken } from '@reduxjs/toolkit/query'
import { Route, Routes, useLocation } from 'react-router'
import { beforeEach, describe, expect, it, vi } from 'vitest'
import tabStyles from '../../components/SubjectTabs/SubjectTabs.module.scss'
import { SubjectLayout } from '../../layout/SubjectLayout/SubjectLayout'
import styles from '../../layout/SubjectLayout/SubjectLayout.module.scss'
import { SubjectOverviewPage } from './SubjectOverviewPage'

const queries = vi.hoisted(() => ({ institution: vi.fn(), faculty: vi.fn(), subject: vi.fn() }))
vi.mock('@/store/api/institution-onboarding/institution-onboarding.api', () => ({
  useRetrieveInstitutionQuery: queries.institution,
}))
vi.mock('@/store/api/faculty/faculty.api', () => ({ useRetrieveFacultyQuery: queries.faculty }))
vi.mock('@/store/api/subject/subject.api', () => ({ useRetrieveSubjectOverviewQuery: queries.subject }))

const Location = () => {
  const { pathname, search } = useLocation()
  return <output aria-label='Current location'>{pathname + search}</output>
}

const renderPage = (search = '', tab = 'overview') =>
  renderWithProviders(
    <>
      <Location />
      <Routes>
        <Route path='/:institutionId/subject/:subjectId' element={<SubjectLayout />}>
          <Route path='overview' element={<SubjectOverviewPage />} />
          <Route path='shared-resources' element={<div>Shared resources content</div>} />
        </Route>
      </Routes>
    </>,
    { initialEntries: [`/institution-1/subject/subject-1/${tab}${search}`] },
  )

describe('SubjectOverviewPage', () => {
  beforeEach(() => {
    vi.clearAllMocks()
    queries.institution.mockReturnValue({ currentData: { name: 'University' } })
    queries.faculty.mockReturnValue({ currentData: { name: 'Science' } })
    queries.subject.mockReturnValue({
      currentData: { subjectInformation: { code: 'COMP1001', name: 'Computer Science', description: 'Introduction' } },
    })
  })

  it('shows a loading indicator while subject data is unavailable', () => {
    queries.subject.mockReturnValue({ currentData: undefined, isError: false })
    renderPage()
    expect(screen.getByRole('progressbar', { name: 'Loading' })).toBeInTheDocument()
  })

  it('shows an error if the subject cannot be loaded', () => {
    queries.subject.mockReturnValue({ isError: true })
    renderPage()
    expect(screen.getByRole('alert')).toHaveTextContent('Unable to load subject overview.')
  })

  it('loads the route details, displays breadcrumbs, and switches tabs', () => {
    renderPage('?facultyId=faculty-1')
    expect(queries.institution).toHaveBeenCalledWith({ institutionId: 'institution-1' })
    expect(queries.faculty).toHaveBeenCalledWith({ facultyId: 'faculty-1' })
    expect(queries.subject).toHaveBeenCalledWith({ subjectId: 'subject-1' })
    expect(screen.getByRole('link', { name: 'University' })).toHaveAttribute('href', '/institution-1/faculty')
    expect(screen.getByRole('link', { name: 'Science' })).toHaveAttribute(
      'href',
      '/institution-1/faculty/units?facultyId=faculty-1',
    )
    expect(screen.getByText('Computer Science')).toBeInTheDocument()
    expect(screen.getByText('Create first offering')).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: /shared resources/i }))
    expect(screen.queryByText('Create first offering')).not.toBeInTheDocument()
    expect(screen.getByText('Shared resources content')).toBeInTheDocument()
    expect(screen.getByLabelText('Current location')).toHaveTextContent(
      '/institution-1/subject/subject-1/shared-resources?facultyId=faculty-1',
    )
    expect(screen.getByRole('button', { name: /shared resources/i })).toHaveClass(tabStyles.active)
    fireEvent.click(screen.getByRole('button', { name: /overview/i }))
    expect(screen.getByText('Create first offering')).toBeInTheDocument()
    expect(screen.getByLabelText('Current location')).toHaveTextContent(
      '/institution-1/subject/subject-1/overview?facultyId=faculty-1',
    )
  })

  it('opens shared resources directly with the correct tab active', () => {
    renderPage('?facultyId=faculty-1', 'shared-resources')
    expect(screen.getByText('Shared resources content')).toBeInTheDocument()
    expect(screen.getByRole('button', { name: /shared resources/i })).toHaveClass(tabStyles.active)
    expect(screen.queryByText('Create first offering')).not.toBeInTheDocument()
  })

  it('skips the faculty query when no faculty ID is supplied', () => {
    renderPage()
    expect(queries.faculty).toHaveBeenCalledWith(skipToken)
    expect(screen.queryByRole('link', { name: 'Science' })).not.toBeInTheDocument()
  })

  it('uses fallback breadcrumb labels while institution and faculty data are unavailable', () => {
    queries.institution.mockReturnValue({})
    queries.faculty.mockReturnValue({})
    renderPage('?facultyId=faculty-1')
    expect(screen.getByRole('link', { name: 'Institution' })).toBeInTheDocument()
    expect(screen.getByRole('link', { name: 'Units' })).toBeInTheDocument()
  })

  it('skips queries and omits optional breadcrumbs when route IDs are missing', () => {
    renderWithProviders(
      <Routes>
        <Route element={<SubjectLayout />}>
          <Route path='/' element={<SubjectOverviewPage />} />
        </Route>
      </Routes>,
      { initialEntries: ['/?facultyId=faculty-1'] },
    )
    expect(queries.institution).toHaveBeenCalledWith(skipToken)
    expect(queries.subject).toHaveBeenCalledWith(skipToken)
    expect(screen.queryByRole('link', { name: 'University' })).not.toBeInTheDocument()
    expect(screen.queryByRole('link', { name: 'Science' })).not.toBeInTheDocument()
  })

  it('invokes the placeholder actions for each incomplete step', () => {
    const log = vi.spyOn(console, 'log').mockImplementation(() => {})
    try {
      renderPage()
      for (const name of ['Add offering', 'Upload outline', 'Invite people']) {
        fireEvent.click(screen.getByRole('button', { name }))
      }
      expect(log).toHaveBeenCalledTimes(3)
      expect(log).toHaveBeenCalledWith('TBI')
    } finally {
      log.mockRestore()
    }
  })

  it('navigates back when the back icon is clicked', async () => {
    const { container } = renderWithProviders(
      <Routes>
        <Route path='/previous' element={<div>Previous page</div>} />
        <Route element={<SubjectLayout />}>
          <Route path='/:institutionId/subject/:subjectId' element={<SubjectOverviewPage />} />
        </Route>
      </Routes>,
      { initialEntries: ['/previous', '/institution-1/subject/subject-1'] },
    )
    fireEvent.click(container.querySelector(`.${styles.pageBackIconWrapper} > div`)!)
    expect(await screen.findByText('Previous page')).toBeInTheDocument()
  })
})
