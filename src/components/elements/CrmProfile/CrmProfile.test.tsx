import { CrmProfile } from '@/components/elements/CrmProfile'
import { mockCurrentUser, renderWithProviders, screen } from '@/test'
import { describe, expect, it } from 'vitest'

describe('CrmProfile', () => {
  it('renders an unknown user when no information is available', () => {
    renderWithProviders(<CrmProfile />)

    expect(screen.getByText('Unknown user')).toBeInTheDocument()
  })

  it('renders the name and mapped role label', () => {
    renderWithProviders(
      <CrmProfile
        firstName={mockCurrentUser.firstName}
        lastName={mockCurrentUser.lastName}
        role={mockCurrentUser.role}
      />,
    )

    expect(screen.getByText('Ada Lovelace')).toBeInTheDocument()
    expect(screen.getByText('Platform Admin')).toBeInTheDocument()
  })

  it('maps the teacher role label', () => {
    renderWithProviders(
      <CrmProfile firstName='Ada' lastName='Lovelace' profileHref='https://example.com/ada.png' role='teacher' />,
    )

    expect(screen.getByText('Teacher')).toBeInTheDocument()
  })

  it('maps the student role label', () => {
    renderWithProviders(<CrmProfile firstName='Sam' lastName='Lee' role='student' />)

    expect(screen.getByText('Student')).toBeInTheDocument()
  })
})
