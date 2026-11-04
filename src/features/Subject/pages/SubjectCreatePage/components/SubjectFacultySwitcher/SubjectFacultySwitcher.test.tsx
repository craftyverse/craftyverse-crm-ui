import { SubjectFacultySwitcher } from '@/features/Subject/pages/SubjectCreatePage/components/SubjectFacultySwitcher/SubjectFacultySwitcher'
import { renderWithProviders, screen } from '@/test'
import { describe, expect, it } from 'vitest'

describe('SubjectFacultySwitcher', () => {
  it('uppercases the institution name and preserves the faculty name', () => {
    renderWithProviders(
      <SubjectFacultySwitcher institutionName='Sydney University' currentFacultyName='Engineering & Science' />,
    )

    expect(screen.getByText('SYDNEY UNIVERSITY')).toBeInTheDocument()
    expect(screen.getByText('Engineering & Science')).toBeInTheDocument()
  })

  it('shows the faculty when the institution name is unavailable', () => {
    const { container } = renderWithProviders(<SubjectFacultySwitcher currentFacultyName='Engineering' />)

    expect(container).toHaveTextContent(/^Engineering$/)
  })

  it('shows the institution when the faculty name is unavailable', () => {
    const { container } = renderWithProviders(<SubjectFacultySwitcher institutionName='Sydney University' />)

    expect(container).toHaveTextContent(/^SYDNEY UNIVERSITY$/)
  })

  it('renders without labels when both names are unavailable', () => {
    const { container } = renderWithProviders(<SubjectFacultySwitcher />)

    expect(container.textContent).toBe('')
  })

  it('updates the displayed names when the selected faculty changes', () => {
    const { rerender } = renderWithProviders(
      <SubjectFacultySwitcher institutionName='Sydney University' currentFacultyName='Engineering' />,
    )

    rerender(<SubjectFacultySwitcher institutionName='Melbourne University' currentFacultyName='Arts' />)

    expect(screen.getByText('MELBOURNE UNIVERSITY')).toBeInTheDocument()
    expect(screen.getByText('Arts')).toBeInTheDocument()
    expect(screen.queryByText('SYDNEY UNIVERSITY')).not.toBeInTheDocument()
    expect(screen.queryByText('Engineering')).not.toBeInTheDocument()
  })
})
