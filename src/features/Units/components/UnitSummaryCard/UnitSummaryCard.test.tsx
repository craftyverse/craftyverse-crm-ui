import dropdownStyles from '@/components/elements/CrmActionDropdown/CrmActionDropdown.module.scss'
import { fireEvent, renderWithProviders, screen } from '@/test'
import type { ComponentProps } from 'react'
import { useLocation } from 'react-router'
import { describe, expect, it } from 'vitest'
import { UnitSummaryCard } from './UnitSummaryCard'

const props: ComponentProps<typeof UnitSummaryCard> = {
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

describe('UnitSummaryCard', () => {
  it('renders unit details, lecturer, resource counts, progress, and update time', () => {
    renderWithProviders(<UnitSummaryCard {...props} />)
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
      <UnitSummaryCard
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

  it('navigates to the encoded unit ID from the footer', () => {
    renderWithProviders(
      <>
        <UnitSummaryCard {...props} />
        <Location />
      </>,
    )
    fireEvent.click(screen.getByText('View Unit'))
    expect(screen.getByLabelText('Current location')).toHaveTextContent(`/unit/${encodeURIComponent(props.id)}`)
  })

  it('navigates to the encoded unit ID through the actions menu', () => {
    const { container } = renderWithProviders(
      <>
        <UnitSummaryCard {...props} />
        <Location />
      </>,
    )
    fireEvent.click(container.querySelector(`.${dropdownStyles.iconWrapper} > div`)!)
    fireEvent.click(screen.getByText('View Details'))
    expect(screen.getByLabelText('Current location')).toHaveTextContent(`/unit/${encodeURIComponent(props.id)}`)
  })
})
