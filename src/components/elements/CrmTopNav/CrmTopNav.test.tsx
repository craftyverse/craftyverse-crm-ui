import { CrmTopNav } from '@/components/elements/CrmTopNav/CrmTopNav'
import { mockCurrentUser, renderWithProviders, screen } from '@/test'
import { describe, expect, it } from 'vitest'

describe('CrmTopNav', () => {
  it('renders the page heading and current user profile', () => {
    renderWithProviders(<CrmTopNav subtitle='Welcome back!' title='Hi, Ada' user={mockCurrentUser} />)

    expect(screen.getByRole('heading', { name: 'Hi, Ada' })).toBeInTheDocument()
    expect(screen.getByText('Welcome back!')).toBeInTheDocument()
    expect(screen.getByText('Ada Lovelace')).toBeInTheDocument()
    expect(screen.getByText('Platform Admin')).toBeInTheDocument()
  })
})
