import { CrmAvatar } from '@/components/elements/CrmAvatar/CrmAvatar'
import { renderWithProviders, screen } from '@/test'
import { describe, expect, it } from 'vitest'

describe('CrmAvatar', () => {
  it('renders a generic avatar without a photo or initials', () => {
    renderWithProviders(<CrmAvatar />)

    expect(screen.getByRole('img', { name: 'Default profile avatar' })).toBeInTheDocument()
  })

  it('renders a standalone small avatar without information', () => {
    renderWithProviders(<CrmAvatar size='small' />)

    expect(screen.getByRole('img', { name: 'Default profile avatar' })).toBeInTheDocument()
  })

  it('renders initials without a photo', () => {
    renderWithProviders(<CrmAvatar initials='AL' />)

    expect(screen.getByText('AL')).toBeInTheDocument()
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
  })

  it('prefers the photo over initials', () => {
    renderWithProviders(<CrmAvatar initials='AL' profileHref='https://example.com/ada.png' />)

    expect(screen.getByRole('img', { name: 'profile picture' })).toHaveAttribute('src', 'https://example.com/ada.png')
    expect(screen.queryByText('AL')).not.toBeInTheDocument()
  })
})
