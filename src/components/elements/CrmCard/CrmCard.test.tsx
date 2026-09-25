import { CrmCard } from '@/components/elements/CrmCard/CrmCard'
import { fireEvent, renderWithProviders, screen } from '@/test'
import type { ComponentProps } from 'react'
import { describe, expect, it, vi } from 'vitest'

const defaultProps = {
  name: 'Craftyverse Academy',
  type: 'University',
  description: 'A specialist institution focused on applied digital learning.',
  location: { city: 'Sydney', state: 'NSW' },
  facultyCount: 12,
  status: 'Active',
  defaultWidth: '360px',
} satisfies ComponentProps<typeof CrmCard>

describe('CrmCard', () => {
  it('renders institution details and the requested card width', () => {
    const { container } = renderWithProviders(<CrmCard {...defaultProps} />)

    expect(screen.getByText(defaultProps.status)).toBeInTheDocument()
    expect(screen.getByText(defaultProps.name)).toBeInTheDocument()
    expect(screen.getByText(defaultProps.description)).toBeInTheDocument()
    expect(screen.getByText('Sydney, NSW')).toBeInTheDocument()
    expect(screen.getByText('12 faculties')).toBeInTheDocument()
    expect(container.firstElementChild).toHaveStyle({ width: '360px' })
    expect(screen.getByRole('button', { name: 'View Institution' })).toHaveAttribute('type', 'button')
  })

  it.each([undefined, ''])('renders the fallback badge when the cover image is %s', (cardCoverImage) => {
    renderWithProviders(<CrmCard {...defaultProps} cardCoverImage={cardCoverImage} />)

    expect(screen.getByText(defaultProps.type)).toBeInTheDocument()
    expect(screen.queryByRole('img')).not.toBeInTheDocument()
  })

  it('renders a supplied logo inside the cover placeholder', () => {
    const logo = 'https://cdn.example/logos/academy.png'
    renderWithProviders(<CrmCard {...defaultProps} logo={logo} />)

    expect(screen.getByRole('img', { name: 'Craftyverse Academy logo' })).toHaveAttribute('src', logo)
    expect(screen.getByText(defaultProps.type)).toBeInTheDocument()
  })

  it('renders a supplied cover image instead of the fallback badge', () => {
    const cardCoverImage = '/images/campus.jpg'
    renderWithProviders(<CrmCard {...defaultProps} cardCoverImage={cardCoverImage} />)

    expect(screen.getByRole('img')).toHaveAttribute('src', cardCoverImage)
    expect(screen.queryByText(defaultProps.type)).not.toBeInTheDocument()
    expect(screen.getByText(defaultProps.name)).toBeInTheDocument()
  })

  it('renders a zero faculty count and supports a percentage width', () => {
    const { container } = renderWithProviders(<CrmCard {...defaultProps} facultyCount={0} defaultWidth='100%' />)

    expect(screen.getByText('0 faculties')).toBeInTheDocument()
    expect(container.firstElementChild).toHaveStyle({ width: '100%' })
  })

  it('calls onCardClick when View Institution is clicked', () => {
    const onCardClick = vi.fn()
    renderWithProviders(<CrmCard {...defaultProps} onCardClick={onCardClick} />)

    expect(onCardClick).not.toHaveBeenCalled()
    fireEvent.click(screen.getByRole('button', { name: 'View Institution' }))

    expect(onCardClick).toHaveBeenCalledOnce()
  })

  it('renders a custom CTA and calls its click handler', () => {
    const onCardClick = vi.fn()
    renderWithProviders(<CrmCard {...defaultProps} ctaLabel='Continue setup' onCardClick={onCardClick} />)

    expect(screen.queryByRole('button', { name: 'View Institution' })).not.toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: 'Continue setup' }))
    expect(onCardClick).toHaveBeenCalledOnce()
  })

  it('allows clicking View Institution without an onCardClick callback', () => {
    renderWithProviders(<CrmCard {...defaultProps} />)

    const button = screen.getByRole('button', { name: 'View Institution' })
    fireEvent.click(button)

    expect(button).toBeEnabled()
    expect(screen.getByText(defaultProps.name)).toBeInTheDocument()
  })
})
