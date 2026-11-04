import dropdownStyles from '@/components/elements/CrmActionDropdown/CrmActionDropdown.module.scss'
import { SubjectSummaryCard } from '@/features/Subject/components/SubjectSummaryCard/SubjectSummaryCard'
import { SubjectRoutes } from '@/features/Subject/SubjectRoutes'
import { fireEvent, mockCurrentUser, renderWithProviders, screen } from '@/test'
import type { ComponentProps } from 'react'
import { Outlet, useLocation } from 'react-router'
import { describe, expect, it, vi } from 'vitest'

vi.mock('@/features/Subject/pages/SubjectOverviewPage/SubjectOverviewPage', () => ({
  SubjectOverviewPage: () => <h1>Subject overview</h1>,
}))

vi.mock('@/features/Subject/layout/SubjectLayout/SubjectLayout', () => ({
  SubjectLayout: () => <Outlet />,
}))

vi.mock('@/features/InstitutionDashboard/components/InstitutionSwitcher', () => ({
  InstitutionSwitcher: () => null,
}))

const props: ComponentProps<typeof SubjectSummaryCard> = {
  institutionId: 'institution-1',
  id: 'unit /?one',
  code: 'COMP101',
  name: 'Computer science',
  description: 'An introduction to computing',
  lecturer: { name: 'Dr Smith' },
  summary: {
    totalResources: 25,
    totalCollections: 4,
    totalLectures: 12,
    totalTutorials: 8,
    totalAssessments: 5,
    totalGuides: 0,
  },
  updatedAt: 'invalid',
}

const Location = () => <output aria-label='Current location'>{useLocation().pathname}</output>

describe('SubjectSummaryCard', () => {
  it('renders unit details, lecturer, resource counts, progress, and update time', () => {
    renderWithProviders(<SubjectSummaryCard {...props} />)
    for (const text of [
      'COMP101',
      'Computer science',
      'An introduction to computing',
      'Dr Smith',
      '25',
      'Resources',
      '4',
      'Collections',
      'No resources yet',
      'Update time unavailable',
    ]) {
      expect(screen.getByText(text)).toBeInTheDocument()
    }
    for (const [label, count] of [
      ['Lectures', '12'],
      ['Tutorials', '8'],
      ['Assessments', '5'],
    ]) {
      expect(screen.getByText(label).parentElement).toHaveTextContent(`${count} ${label}`)
    }
    expect(screen.getByRole('progressbar')).toHaveAttribute('max', '25')
    expect(screen.getByRole('progressbar')).toHaveAttribute('value', '0')
  })

  it('handles missing optional details and an empty resource summary', () => {
    renderWithProviders(
      <SubjectSummaryCard
        {...props}
        lecturer={undefined}
        description={undefined}
        summary={{
          totalResources: 0,
          totalCollections: 0,
          totalLectures: 0,
          totalTutorials: 0,
          totalAssessments: 0,
          totalGuides: 0,
        }}
      />,
    )
    expect(screen.getByText('Lectuer (TBA)')).toBeInTheDocument()
    expect(screen.queryByText(props.description!)).not.toBeInTheDocument()
    expect(screen.getByRole('progressbar')).toHaveAttribute('value', '0')
  })

  it('opens the overview route from View Unit with an encoded unit ID', () => {
    renderWithProviders(
      <>
        <SubjectSummaryCard {...props} />
        <Location />
        <SubjectRoutes />
      </>,
      { preloadedState: { user: mockCurrentUser } },
    )
    fireEvent.click(screen.getByText('View Unit'))
    expect(screen.getByLabelText('Current location')).toHaveTextContent(
      `/${props.institutionId}/unit/${encodeURIComponent(props.id)}/overview`,
    )
    expect(screen.getByRole('heading', { name: 'Subject overview' })).toBeInTheDocument()
    fireEvent.click(screen.getByText('Academic Management'))
    expect(screen.getByRole('link', { name: 'Units' })).toHaveAttribute('aria-current', 'page')
    expect(screen.getByRole('link', { name: 'Faculties' })).toHaveAttribute('href', '/institution-1/faculty')
  })

  it('navigates to the encoded unit ID through the actions menu', () => {
    const { container } = renderWithProviders(
      <>
        <SubjectSummaryCard {...props} />
        <Location />
      </>,
    )
    fireEvent.click(container.querySelector(`.${dropdownStyles.iconWrapper} > div`)!)
    fireEvent.click(screen.getByText('View Details'))
    expect(screen.getByLabelText('Current location')).toHaveTextContent(
      `/${props.institutionId}/unit/${encodeURIComponent(props.id)}/overview`,
    )
  })
})
