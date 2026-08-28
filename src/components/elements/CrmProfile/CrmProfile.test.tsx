import { CrmProfile } from '@/components/elements/CrmProfile/CrmProfile'
import { mockCurrentUser, renderWithProviders, screen } from '@/test'
import { describe, expect, it } from 'vitest'

describe('CrmProfile', () => {
  it('renders initials and the mapped role label', () => {
    renderWithProviders(
      <CrmProfile firstName={mockCurrentUser.firstName} lastName={mockCurrentUser.lastName} role={mockCurrentUser.role} />,
    )

    expect(screen.getByText('AL')).toBeInTheDocument()
    expect(screen.getByText('Ada Lovelace')).toBeInTheDocument()
    expect(screen.getByText('Platform Admin')).toBeInTheDocument()
  })

  it('renders a profile image when a href is provided', () => {
    renderWithProviders(
      <CrmProfile
        firstName='Ada'
        lastName='Lovelace'
        profileHref='https://example.com/ada.png'
        role='teacher'
      />,
    )

    expect(screen.getByRole('img', { name: 'profile picture' })).toHaveAttribute(
      'src',
      'https://example.com/ada.png',
    )
    expect(screen.getByText('Teacher')).toBeInTheDocument()
  })

  it('maps the student role label', () => {
    renderWithProviders(<CrmProfile firstName='Sam' lastName='Lee' role='student' />)

    expect(screen.getByText('SL')).toBeInTheDocument()
    expect(screen.getByText('Student')).toBeInTheDocument()
  })
})
